import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
export default function NotFound() {
  return <section className="shell detail empty-state"><p className="eyebrow">404 / Page unavailable</p><h1>Page not found.</h1><p>The address may have changed.</p><Link className="button button-primary" href="/"><ArrowLeft size={17} /> Back to portfolio</Link></section>
}
