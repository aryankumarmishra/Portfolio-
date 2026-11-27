import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import '@/app/globals.css'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { portfolio } from '@/config/portfolio'
import { absoluteUrl, description, isIndexable, siteUrl } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: `${portfolio.name} — AI/ML Developer`, template: `%s | ${portfolio.name}` },
  description,
  applicationName: `${portfolio.name} Portfolio`,
  robots: { index: isIndexable, follow: isIndexable },
  openGraph: { type: 'website', siteName: portfolio.name, title: `${portfolio.name} — AI/ML Developer`, description, url: absoluteUrl('/') },
  twitter: { card: 'summary_large_image', title: `${portfolio.name} — AI/ML Developer`, description },
}

const themeScript = "try { document.documentElement.dataset.theme = localStorage.getItem('akm-theme') === 'light' ? 'light' : 'dark'; } catch {}"

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      {portfolio.features.analytics && process.env.VERCEL === '1' && <Analytics />}
      {portfolio.features.speedInsights && process.env.VERCEL === '1' && <SpeedInsights />}
    </body>
  </html>
}
