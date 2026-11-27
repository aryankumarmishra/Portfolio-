import { ImageResponse } from 'next/og'
import { portfolio } from '@/config/portfolio'
export const alt = `${portfolio.name} — AI/ML Developer`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 85, background: 'linear-gradient(130deg,#090b10,#152045)', color: '#f5f5f5', border: '12px solid #253053' }}>
      <div style={{ display: 'flex', color: '#9aafff', fontSize: 30, letterSpacing: 4 }}>AKM / AI ENGINEERING</div>
      <div style={{ display: 'flex', fontSize: 77, fontWeight: 750, marginTop: 28 }}>{portfolio.name}</div>
      <div style={{ display: 'flex', fontSize: 35, color: '#c9d2f3', marginTop: 27, maxWidth: 920 }}>{portfolio.tagline}</div>
    </div>, size,
  )
}
