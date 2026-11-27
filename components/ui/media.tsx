'use client'

import { useRef, useState } from 'react'
import Image, { type ImageProps } from 'next/image'
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react'
import type { Photo } from '@/data/achievements'

export function SafeImage({ alt, ...props }: ImageProps) {
  const [broken, setBroken] = useState(false)
  return broken ? <div className="image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}><ImageOff size={24} aria-hidden /></div> : <Image {...props} alt={alt} onError={() => setBroken(true)} />
}

export function Lightbox({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0)
  const reader = useRef<HTMLDialogElement>(null)
  const touch = useRef<number | null>(null)
  if (!photos.length) return null
  const openPhoto = photos[index]
  const move = (delta: number) => setIndex(current => (current + delta + photos.length) % photos.length)

  return <>
    <div className="photo-gallery">{photos.map((photo, position) => <figure key={photo.src}>
      <button className="photo-button" type="button" aria-label={`Enlarge photo: ${photo.caption}`} onClick={() => { setIndex(position); reader.current?.showModal() }}>
        <SafeImage src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} sizes="(max-width: 670px) 90vw, 540px" />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>)}</div>
    <dialog className="dialog lightbox" ref={reader} aria-label="Image viewer"
      onClick={event => { if (event.target === event.currentTarget) reader.current?.close() }}
      onKeyDown={event => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1) }}
      onTouchStart={event => { touch.current = event.touches[0]?.clientX ?? null }}
      onTouchEnd={event => { const end = event.changedTouches[0]?.clientX; if (touch.current !== null && end !== undefined && Math.abs(end - touch.current) > 45) move(end < touch.current ? 1 : -1); touch.current = null }}>
      <div className="lightbox-panel">
        <div className="dialog-heading"><span aria-live="polite">{index + 1} / {photos.length}</span><button type="button" className="icon-button" aria-label="Close image viewer" onClick={() => reader.current?.close()}><X size={21} /></button></div>
        <figure><SafeImage key={openPhoto.src} src={openPhoto.src} alt={openPhoto.caption} width={openPhoto.width} height={openPhoto.height} sizes="90vw" /><figcaption>{openPhoto.caption}</figcaption></figure>
        {photos.length > 1 && <div className="lightbox-controls"><button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ChevronLeft /></button><button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}><ChevronRight /></button></div>}
      </div>
    </dialog>
  </>
}
