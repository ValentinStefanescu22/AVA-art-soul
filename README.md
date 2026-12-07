# AVA Art & Soul

The website of **AVA Art & Soul**, a small business in Bucharest run by a ceramic artist and accredited
personal-development counsellor. It offers creative clay workshops (for groups, companies, schools and children),
1:1 counselling sessions and private art sessions, booked and paid for on the site.

**Live:** [avacreative.ro](https://avacreative.ro) · Romanian and English · launched November 2026

This is a real client project, in production, with real bookings and payments. I designed, built and deployed it,
and I maintain it.

## What it does

- **Workshop sign-ups with live seats.** Each group workshop is a ticket showing the seats left in real time. People
  pay by card (Stripe Payment Links) or reserve a seat for 48 hours and pay by bank transfer. A Cloudflare Worker
  keeps the seat count in a D1 (SQLite) database, listens to Stripe webhooks, and adjusts each payment link's limit,
  so a workshop can never be oversold. When it fills up, it shows "Sold out".
- **An admin page for the owner** (behind Cloudflare Access): mark bank transfers as paid, add bookings made by phone
  or in person, print the list of participants for the day, export to Excel.
- **1:1 bookings** through an embedded Cal.com calendar with card payment. A custom picker lets people choose how
  many adults and children come and shows the price.
- **Bilingual (RO/EN)** without an i18n library. The TypeScript compiler checks that the English content has exactly
  the same shape as the Romanian.
- **Content in plain data files.** No CMS: workshops, testimonials and the gallery are updated by editing a
  TypeScript file. A nightly CI rebuild keeps past workshops on the page until their month is over.
- **Forms, newsletter and analytics** with free services: Web3Forms (plus a backup copy of every message in D1),
  MailerLite, and Cloudflare Web Analytics (no cookies, so no cookie banner).

## Tech stack

| | |
| --- | --- |
| Front end | Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4, CSS Modules |
| Back end | Cloudflare Workers + D1 (bookings, admin, Stripe webhook), no framework, no Stripe SDK |
| Hosting | Cloudflare (static assets + Worker), custom domain, security headers and a per-page CSP |
| Payments | Stripe Payment Links and webhooks, Cal.com with Stripe |
| Testing | Vitest + Testing Library (~1,000 unit tests), Playwright + axe (~1,000 end-to-end and accessibility checks on desktop, Android and iPhone), Lighthouse CI |
| CI/CD | GitHub Actions: lint, types, tests, build, e2e, Lighthouse budgets, then deploy; CodeQL; nightly rebuild |

## Details I cared about

- **Performance:** images go through a build step with `sharp` (AVIF/WebP at several widths, blur placeholders).
  Fonts are subset to only the characters the site uses. Every page is measured on a throttled mid-range phone, and
  the build fails if it gets slower.
- **Accessibility:** keyboard navigation, visible focus, enough contrast, respect for `prefers-reduced-motion`, and
  axe checks on every page.
- **Security:** a strict Content Security Policy with per-page script hashes, generated after the build. The admin
  area sits behind Cloudflare Access and checks its JWT again in the Worker. Webhooks are signature-verified, and
  public endpoints are rate-limited.
- **SEO:** per-page metadata in both languages, `hreflang`, a sitemap, Open Graph images generated per page, and
  JSON-LD (business, person, events, breadcrumbs).
- **Design:** a custom visual identity: a hero with an SVG "stamp pressed into clay" lit by a light that follows the
  cursor, an animated ticket layout, and a bottom-sheet menu on mobile.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000/ro
npm run check      # images, lint, types, unit tests
npm run build && npm run preview   # the production build with the Worker, http://localhost:8788
npm run e2e        # end-to-end tests (after a build)
```

## Project layout

```
src/app/          pages (App Router, /[lang]/…)
src/components/   UI, by section
src/content/      all texts (ro/, en/) and the data files (workshops, gallery, testimonials)
worker/           Cloudflare Worker: seats, bank-transfer reservations, Stripe webhook, admin page
migrations/       D1 database schema
scripts/          build steps: images, fonts, icons, CSP headers
tests/            unit/ (Vitest) and e2e/ (Playwright)
```

The project notes ([CLAUDE.md](CLAUDE.md)), the deployment guide ([docs/deploy.md](docs/deploy.md)) and the design
system ([DESIGN.md](DESIGN.md)) are in Romanian, the language the project was built in.
