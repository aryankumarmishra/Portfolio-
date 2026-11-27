import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Lightbox } from '@/components/ui/media'
import { gallery } from '@/data/achievements'
import { absoluteUrl } from '@/lib/site'
export const metadata: Metadata = { title: 'Photo Gallery', alternates: { canonical: absoluteUrl('/gallery') } }
export default function Page() {
  if (!gallery.length) notFound()
  return <section className="shell detail"><header className="detail-heading"><h1>Photo Gallery</h1></header><Lightbox photos={gallery} /></section>
}
