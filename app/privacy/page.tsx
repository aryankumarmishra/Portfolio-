import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'
import { portfolio } from '@/config/portfolio'
export const metadata: Metadata = { title: 'Privacy', alternates: { canonical: absoluteUrl('/privacy') } }
export default function Privacy() {
  return <article className="shell detail"><header className="detail-heading"><h1>Privacy</h1></header><div className="detail-body prose">
    <h2>Theme preference</h2><p>The site saves your color theme on your device so it can restore that preference on your next visit.</p>
    {(portfolio.features.analytics || portfolio.features.speedInsights) && <><h2>Traffic and performance</h2><p>When hosted on Vercel, the site may use Vercel Analytics and Speed Insights for traffic and performance measurements.</p></>}
    <h2>Contact</h2><p>When the contact form is enabled, the details you submit are sent through Resend to the portfolio owner to handle your message. The form uses short-lived rate-limit counters to limit spam.</p>
  </div></article>
}
