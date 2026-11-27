import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { Brand, SocialLinks } from '@/components/ui/primitives'
import { portfolio } from '@/config/portfolio'
import { gallery } from '@/data/achievements'

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-main"><div><Brand /><p>{portfolio.tagline}</p></div><nav aria-label="Footer navigation"><Link href="/#projects">Projects</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link>{gallery.length > 0 && <Link href="/gallery">Gallery</Link>}</nav><SocialLinks /></div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {portfolio.name}</p><p>Built with Next.js and TypeScript</p><Link href="/privacy">Privacy</Link><a href="#top" className="inline-link">Back to top <ArrowUp size={14} /></a></div>
  </div></footer>
}
