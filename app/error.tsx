'use client'
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section className="shell detail empty-state"><h1>This page couldn’t load.</h1><button type="button" className="button button-primary" onClick={reset}>Try again</button></section>
}
