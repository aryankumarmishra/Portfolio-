import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Achievements, Certificates } from '@/components/sections/achievements'
import { achievements } from '@/data/achievements'
import { certificates } from '@/data/certificates'
import { absoluteUrl } from '@/lib/site'
export const metadata: Metadata = { title: 'Achievements', alternates: { canonical: absoluteUrl('/achievements') } }
export default function Page() {
  if (!achievements.some(item => item.verified) && !certificates.length) notFound()
  return <><header className="shell detail-heading"><h1>Achievements</h1></header><Achievements standalone /><Certificates /></>
}
