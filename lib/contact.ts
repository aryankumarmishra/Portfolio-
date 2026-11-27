import 'server-only'
import { createHmac } from 'node:crypto'

export function isContactConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM && process.env.CONTACT_TO && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
}

async function consume(key: string, limit: number, expiry: number) {
  const script = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n"
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(3500),
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', script, 1, key, expiry]),
  })
  if (!response.ok) throw new Error('Rate limit store unavailable')
  const { result } = await response.json() as { result?: number }
  if (typeof result !== 'number') throw new Error('Invalid rate limit response')
  return result <= limit
}

export async function permitContact(ip: string) {
  const digest = createHmac('sha256', process.env.UPSTASH_REDIS_REST_TOKEN!).update(ip).digest('hex')
  if (!await consume(`akm:contact:ip:${digest}`, 4, 600)) return false
  return consume('akm:contact:global', 40, 3600)
}

export async function limitedBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) throw new Error('Empty request')
  const decoder = new TextDecoder()
  let body = ''
  let bytes = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    bytes += value.length
    if (bytes > 16000) {
      await reader.cancel()
      throw new RangeError('Request is too large')
    }
    body += decoder.decode(value, { stream: true })
  }
  return JSON.parse(body + decoder.decode()) as unknown
}
