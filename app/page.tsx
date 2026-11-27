import type { Metadata } from 'next'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { About, Skills, Journey } from '@/components/sections/profile'
import { Achievements, Certificates } from '@/components/sections/achievements'
import { GitHubDashboard } from '@/components/sections/github'
import { Contact } from '@/components/sections/contact'
import { ArticleIndex } from '@/components/sections/blog'
import { portfolio } from '@/config/portfolio'
import { articles } from '@/data/articles'
import { absoluteUrl, jsonLd } from '@/lib/site'
import { isContactConfigured } from '@/lib/contact'

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } }

export default function Home() {
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: portfolio.name,
    jobTitle: 'AI/ML Developer', url: absoluteUrl('/'), sameAs: Object.values(portfolio.social).filter(Boolean),
    affiliation: { '@type': 'CollegeOrUniversity', name: portfolio.education.college },
    homeLocation: { '@type': 'Country', name: portfolio.location },
    ...(portfolio.portrait ? { image: absoluteUrl(portfolio.portrait) } : {}),
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />
    <Hero />
    <Projects />
    <About />
    <Skills />
    <Achievements />
    <Certificates />
    <Journey />
    {portfolio.features.github && <GitHubDashboard />}
    {articles.some(article => article.published) && <ArticleIndex />}
    <Contact enabled={isContactConfigured()} />
  </>
}
