'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, CircuitBoard, Download } from 'lucide-react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { SocialLinks } from '@/components/ui/primitives'
import { SafeImage } from '@/components/ui/media'
import { portfolio } from '@/config/portfolio'

function NeuralField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const nodes = Array.from({ length: 29 }, (_, index) => ({
      x: ((index * 73 + 19) % 113) / 113,
      y: ((index * index * 7 + 53 * index + 17) % 127) / 127,
    }))
    function draw(event?: PointerEvent) {
      const rect = element!.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      element!.width = rect.width * ratio
      element!.height = rect.height * ratio
      context!.scale(ratio, ratio)
      const points = nodes.map(node => ({ x: node.x * rect.width, y: node.y * rect.height }))
      const pointer = event && { x: event.clientX - rect.left, y: event.clientY - rect.top }
      const maxDistance = Math.min(112, rect.width / 4)
      points.forEach((point, index) => {
        context!.fillStyle = '#819dff80'
        context!.fillRect(point.x, point.y, 2, 2)
        for (const other of points.slice(index + 1)) {
          const distance = Math.hypot(other.x - point.x, other.y - point.y)
          if (distance > maxDistance) continue
          const near = pointer && Math.hypot(point.x - pointer.x, point.y - pointer.y) < 135
          context!.strokeStyle = `rgba(129,157,255,${(1 - distance / maxDistance) * (near ? 0.48 : 0.21)})`
          context!.beginPath()
          context!.moveTo(point.x, point.y)
          context!.lineTo(other.x, other.y)
          context!.stroke()
        }
      })
    }
    let frame = 0
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => draw(event))
    }
    const reset = () => draw()
    const observer = new ResizeObserver(reset)
    observer.observe(element)
    if (!reduced && window.matchMedia('(pointer:fine)').matches) {
      element.addEventListener('pointermove', move, { passive: true })
      element.addEventListener('pointerleave', reset)
    }
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
    }
  }, [reduced])
  return <canvas ref={canvas} className="neural-field" aria-hidden />
}

export function Hero() {
  const reduced = useReducedMotion()
  const [role, setRole] = useState(0)
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setRole(current => (current + 1) % portfolio.roles.length), 3900)
    return () => window.clearInterval(timer)
  }, [reduced])

  return <section id="home" className="hero">
    <div className="shell hero-grid">
      <div className="hero-copy">
        <div className="hero-intro">
          {portfolio.available && <p className="availability"><span />Open to opportunities</p>}
          <p className="hero-name">{portfolio.name}</p>
          <h1>{portfolio.tagline.split(/(?<=\.)\s+/).map((line, index) => <span className={index === 1 ? "accent-text" : undefined} key={line}>{line}</span>)}</h1>
          <div className="hero-role"><span className="sr-only">{portfolio.title}</span><span aria-hidden className="role-prefix">&gt;_</span><span aria-hidden className="role-current"><AnimatePresence mode="wait" initial={false}><m.span key={role} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -5 }} transition={{ duration: 0.18 }}>{portfolio.roles[role]}</m.span></AnimatePresence></span></div>
          <p className="hero-description">{portfolio.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore My Work <ArrowRight size={17} /></a>
            {portfolio.resume ? <a className="button button-secondary" href={portfolio.resume} download><Download size={16} /> Download Résumé</a> : <a className="button button-secondary" href="#contact">Get in Touch</a>}
          </div>
          <SocialLinks />
        </div>
      </div>
      <div className="hero-visual" data-portrait={Boolean(portfolio.portrait)}>
        <div className="visual-art">
          <SafeImage src={portfolio.portrait || '/images/projects/processor.webp'} alt={portfolio.portrait ? `Portrait of ${portfolio.name}` : ''} fill loading="eager" fetchPriority="high" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 48vw, 560px" className={portfolio.portrait ? 'portrait' : 'processor'} />
          {!portfolio.portrait && <NeuralField />}
        </div>
        <div className="visual-corner top-left" aria-hidden /><div className="visual-corner top-right" aria-hidden /><div className="visual-corner bottom-left" aria-hidden /><div className="visual-corner bottom-right" aria-hidden />
        <div className="visual-label"><CircuitBoard size={15} aria-hidden /><span>Artificial Intelligence / Machine Learning</span></div>
      </div>
    </div>
    <div className="shell hero-bottom"><a href="#projects" className="scroll-link"><ArrowDown size={15} /> Scroll to explore</a><span>{portfolio.location} / AI Engineering</span></div>
  </section>
}
