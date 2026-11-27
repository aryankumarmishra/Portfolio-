import { portfolio } from '@/config/portfolio'

export const description = `${portfolio.name} is an AI/ML engineering student in India. Explore work in retrieval, machine learning and intelligent systems.`
export const siteUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
export const isIndexable = Boolean(siteUrl) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
export const absoluteUrl = (path: string) => siteUrl ? new URL(path, siteUrl).href : undefined
export const jsonLd = (value: Record<string, unknown>) => JSON.stringify(value).replace(/</g, '\\u003c')
