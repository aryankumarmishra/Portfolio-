# Aryan Kumar Mishra | AI/ML Engineering Portfolio

A responsive portfolio with seven project case studies, a searchable project index, a technical timeline and an on-demand GitHub dashboard. Hybrid RAG, Sahayak AI and Mini Search Engine are backed by public repositories. The remaining four entries describe plans.

Built with Next.js App Router, strict TypeScript, React, Tailwind CSS, Motion, Lucide, MDX, Zod and React Hook Form. Optional integrations include Resend, Upstash Redis, Vercel Analytics and Vercel Speed Insights.

[Live portfolio](https://aryan-kumar-mishra.vercel.app)

![Desktop overview of the portfolio](docs/screenshots/desktop.webp)

[Mobile screenshot](docs/screenshots/mobile.webp) · [Test and Lighthouse results](docs/verification.md)

## Run locally

Use Node.js 24 LTS and npm.

```sh
git clone https://github.com/aryankumarmishra/Portfolio-.git
cd Portfolio-
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). The project index, all seven case studies, themes and search work without credentials. Search with Ctrl+K or Cmd+K. The blog, photo gallery and certificates appear when configured content is available.

## Update the portfolio

| To update | Edit |
| --- | --- |
| Name, introduction, education, availability, about cards and social links | `config/portfolio.ts` |
| Profile photograph | Add an approved image under `public/images/profile/` and set `portrait` to its public path, such as `/images/profile/portrait.webp`. |
| Résumé | Put a public PDF in `public/resume/` and set `resume` to its public path. Download links appear automatically. |
| Projects and project statuses | Edit `data/projects.ts`. Add an entry with a unique slug, status, summary, stack and architecture stages. Reserve `featured: true` for completed, evidenced work. |
| Project case study narrative | Add a trusted MDX file under `content/projects/` and set the project’s `writeup` field to the MDX filename without its extension. Use `public/images/projects/` for screenshots and covers. Set the real width, height and caption for each screenshot. |
| Skills and status | Edit the inventory and `verifiedSkills` map in `data/skills.ts`. Add a status and supporting source for confirmed skills. Entries without evidence display as proposed. |
| Achievements and related photos | Add entries in `data/achievements.ts`. Set `verified: true` after checking evidence and any stated result. |
| Certificates | Add confirmed entries in `data/certificates.ts` with issuer, category, credential information and an optional image from `public/images/certificates/`. |
| Education and career milestones | Edit `data/timeline.ts`. Use `Completed`, `In progress` or `Goal` and leave dates blank when unknown. |
| Personal photo gallery | Add approved images under `public/images/achievements/` or `public/images/profile/` and register dimensions and captions in the `gallery` array in `data/achievements.ts`. |
| Blog | Copy `content/blog/draft-template.mdx` to `content/blog/<slug>.mdx`. Add matching metadata to `data/articles.ts`. Set `published: true` only when the final text and metadata are ready. Authored MDX files are executable source, so only commit content you trust. |
| GitHub or Vercel telemetry | Update `features` in `config/portfolio.ts` and redeploy. |

The processor illustration and project covers are conceptual artwork. The two Hybrid RAG screenshots and benchmark figures come from the [Hybrid RAG repository](https://github.com/aryankumarmishra/Hybrid-RAG).

## Environment variables

Set the values in `.env.local` for development or under **Settings → Environment Variables** on Vercel. Keep production credentials in the production environment.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical HTTPS origin for a custom domain or non-Vercel production hosting. Vercel can supply the production domain automatically. |
| `GITHUB_TOKEN` | Optional server-only token for higher GitHub API quota. Use a token scoped to public metadata. |
| `RESEND_API_KEY` | Server-only Resend key with sending access. |
| `CONTACT_FROM` | A verified sender, such as `Portfolio <contact@your-domain.example>`. |
| `CONTACT_TO` | Inbox for contact submissions. |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint for distributed submission limits. |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only Upstash Redis REST token. |

All five contact service settings must be available at build and runtime to show the form and accept submissions. Enter your approved public email separately in `config/portfolio.ts` to expose the mailto fallback. Test production delivery from the form after deployment. The rate limiter applies per-client and site-wide limits with expiring counters.

## Deploy to Vercel

1. Sign in to Vercel and import `aryankumarmishra/Portfolio-` under **Add New → Project**. Grant the Vercel GitHub App access to this repository if prompted.
2. Pick the Next.js preset, project root `./`, Node.js 24.x and project name `aryan-kumar-mishra` if available.
3. Set any environment variables and deploy. Set `main` as the production branch in **Settings → Git**. Vercel will build pull request previews and deploy pushes to `main`.
4. Enable Web Analytics and Speed Insights in the Vercel dashboard if desired.
5. To attach an owned domain, add it under **Settings → Domains**, follow the displayed DNS instructions, and set `SITE_URL` to the resulting HTTPS origin. Redeploy for metadata changes.
6. Verify the homepage, all seven case studies, HTTPS, `/robots.txt`, `/sitemap.xml` and the canonical metadata. Run the browser tests against the live host with `PLAYWRIGHT_BASE_URL`.

## Quality checks

```sh
npm run typecheck
npm run lint
npm audit --omit=dev --audit-level=high
npm run build
npx playwright install chromium
npm test
```

GitHub Actions runs these checks on pushes and pull requests. Playwright covers desktop and mobile Chromium, including axe WCAG A/AA checks for the homepage and the Hybrid RAG case study. Single-run Lighthouse lab scores vary by device and network. Use Vercel Speed Insights to check field metrics after public traffic accumulates.

## Missing assets and limitations

- Awaiting a résumé PDF, public email, LinkedIn URL and X URL.
- Awaiting eligible certificate files and event photographs, verification of HackMatrix 2026 participation or results, and approved articles.
- Awaiting supplied project screenshots and video for the other projects, and data or evaluation evidence for any future implementation.
- The GitHub dashboard shows recent public events and primary languages for up to 100 recent repositories. The public Events API does not provide a complete contribution calendar.
- The optional AI playground and Ask Aryan AI have no configured providers and are excluded from the interface.
- Contact delivery requires a verified Resend sender and an Upstash rate-limit store. The site currently links to the public GitHub profile as a contact option.
- A source license is pending owner approval.
