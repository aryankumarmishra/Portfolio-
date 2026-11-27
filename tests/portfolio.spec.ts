import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../data/projects'
import { portfolio } from '../config/portfolio'

test('home renders without broken artwork or viewport overflow', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Building Intelligence.')
  await expect(page.locator('.visual-art img')).toHaveJSProperty('complete', true)
  expect(await page.locator('.visual-art img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth))
  await page.getByRole('link', { name: 'Explore My Work' }).click()
  await expect(page).toHaveURL(/#projects$/)
})

test('category filters, project actions, architecture diagram and lightbox work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Social Impact', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
  await page.getByRole('link', { name: 'Case study: Sahayak AI' }).click()
  await expect(page).toHaveURL(/\/projects\/sahayak-ai$/)
  await expect(page.getByRole('heading', { name: 'Sahayak AI', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Open live demo' })).toHaveAttribute('href', 'https://sahayakaii.netlify.app')
  await page.goto('/projects/hybrid-rag')
  await page.getByRole('button', { name: 'Fuse and rerank' }).click()
  await expect(page.getByText('Apply reciprocal rank fusion', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: /Enlarge photo: Dashboard overview/ }).click()
  await expect(page.getByRole('dialog', { name: 'Image viewer' })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog', { name: 'Image viewer' }).getByText('2 / 2')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Image viewer' })).toHaveCount(0)
})

test('theme persists, keyboard search works, and navigation targets exist', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Main navigation' })
  if (isMobile) await page.getByRole('button', { name: 'Open navigation' }).click()
  for (const link of await nav.getByRole('link').all()) {
    const href = await link.getAttribute('href')
    await expect(page.locator(href!.replace('/', ''))).toHaveCount(1)
  }
  await nav.getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL(/#contact$/)
  await page.keyboard.press('Control+k')
  const search = page.getByRole('searchbox', { name: 'Search projects, articles and sections' })
  await expect(search).toBeFocused()
  await search.fill('fraud')
  await page.getByRole('dialog', { name: 'Search portfolio' }).getByRole('link', { name: /Advanced Fraud Detection System/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Advanced Fraud Detection System')
  await expect(page.getByText('AI / ML / Planned', { exact: true })).toBeVisible()
})

test('every project and metadata route returns successfully', async ({ request }) => {
  for (const route of [...projects.map(project => `/projects/${project.slug}`), '/achievements', '/privacy', '/robots.txt', '/sitemap.xml', '/opengraph-image', '/icon.svg']) {
    expect((await request.get(route)).status(), route).toBe(200)
  }
  expect((await request.get('/projects/does-not-exist')).status()).toBe(404)
  if (portfolio.resume) {
    const file = await request.get(portfolio.resume)
    expect(file.ok()).toBeTruthy()
    expect(file.headers()['content-type']).toContain('application/pdf')
  }
})

test('contact rejects invalid input, cross-origin requests, and unconfigured delivery', async ({ request, baseURL }) => {
  const valid = { name: 'Test Visitor', email: 'visitor@example.com', subject: 'A test subject', message: 'This is a QA test message.' }
  const origin = new URL(baseURL!).origin
  expect((await request.post('/api/contact', { headers: { origin: 'https://invalid.example' }, data: valid })).status()).toBe(403)
  expect((await request.post('/api/contact', { headers: { origin }, data: { ...valid, email: 'invalid' } })).status()).toBe(400)
  expect((await request.post('/api/contact', { headers: { origin }, data: { ...valid, website: 'spam' } })).status()).toBe(400)
  if (!process.env.RESEND_API_KEY) expect((await request.post('/api/contact', { headers: { origin }, data: valid })).status()).toBe(503)
})

test('GitHub shows a loading state and provider failure fallback', async ({ page }) => {
  let respond!: () => void
  const gate = new Promise<void>(resolve => { respond = resolve })
  await page.route('**/api/github', async route => { await gate; await route.fulfill({ status: 503, json: { message: 'Unavailable' } }) })
  await page.goto('/')
  try {
    await page.getByRole('heading', { name: 'On GitHub' }).scrollIntoViewIfNeeded()
    await expect(page.getByText('Loading GitHub activity')).toHaveCount(1)
  } finally {
    respond()
  }
  await expect(page.getByText('GitHub data is temporarily unavailable.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'View profile' })).toHaveAttribute('href', portfolio.social.github)
})

test('broken project art gets a fallback', async ({ page }) => {
  await page.route('**/_next/image?**', route => route.request().url().includes('rag.webp') ? route.abort() : route.continue())
  await page.goto('/projects/hybrid-rag')
  await expect(page.locator('.detail-art .image-fallback')).toBeVisible()
})

test('reduced motion disables scrolling animation and title rotation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.locator('html').evaluate(node => getComputedStyle(node).scrollBehavior)).toBe('auto')
  await expect(page.locator('.role-current')).toHaveText('AI/ML Developer')
})

test('home and project detail have no automated WCAG A/AA violations', async ({ page }) => {
  for (const route of ['/', '/projects/hybrid-rag']) {
    await page.goto(route)
    const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(report.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
  }
})

test('skills filtering, back-to-top, and copying a case-study link work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.addInitScript(() => Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }))
  await page.goto('/')
  const skills = page.locator('#skills')
  await skills.getByRole('button', { name: 'Development', exact: true }).click()
  await expect(skills.getByRole('heading', { level: 3 })).toHaveText('Development')
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page).toHaveURL(/#top$/)
  await page.goto('/projects/mini-search-engine')
  await page.getByRole('button', { name: 'Share', exact: true }).click()
  await expect(page.getByText('Link copied.')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url())
})
