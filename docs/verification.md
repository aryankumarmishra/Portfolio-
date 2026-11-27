# Portfolio verification

The production build, TypeScript check and ESLint check passed. The production dependency audit reported zero known vulnerabilities. The Playwright suite passed 20 checks across desktop Chromium and iPhone 13 viewport emulation. Automated axe WCAG A/AA scans reported zero violations on the home page and Hybrid RAG case study in both viewport projects.

## Lighthouse lab results

The Lighthouse 13.6 run used a production build on localhost with a production canonical URL configured. The mobile profile simulated a slower device and network. The temporary Vercel deployment intentionally blocks indexing, so the SEO audit used the production configuration locally.

| Measure | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 80 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 0.7 s | 2.5 s |
| Cumulative Layout Shift | 0.000 | 0.012 |
| Total Blocking Time | 0 ms | 700 ms |

Mobile performance scored below the target of 90 in this lab run. Lighthouse timing varied across runs on the shared test machine. Total Blocking Time is a lab measurement. Field Interaction to Next Paint requires real traffic and remains unmeasured.

## Integration checks

- The temporary Vercel host served the homepage, project routes, Open Graph image, robots.txt and sitemap over verified HTTPS.
- The GitHub API integration returned public repository data from Vercel. Playwright also exercised its loading and failure states.
- Contact tests verified invalid fields, cross-origin rejection, spam field rejection and the unconfigured response. A real email delivery test requires a verified Resend sender and a configured Upstash store.
- Résumé download requires an approved PDF. Blog and photo gallery routes are withheld until content is published.
