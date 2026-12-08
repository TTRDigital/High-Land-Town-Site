# Highlandtown Dental Group – staging site

Redesign of https://www.highlandtowndentalgroup.com/ as a **staging site** (prospect, not a client). Nothing here touches the practice's live site, DNS or accounts.

- Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`), Tailwind CSS v4, TypeScript, Lucide icons.
- Every URL from the live site's sitemap is kept (39 URLs; see `docs/pages.csv`). Two junk WordPress URLs are 301'd in `vercel.json`.
- All content lives in `lib/data/*.ts` with types in `lib/data/types.ts`, shaped so each file can become a Sanity document type later.
- Staging is `noindex` on every page (meta robots via `lib/site.ts`) **and** `X-Robots-Tag` via `vercel.json`.

## Commands

```bash
npm install
npm run dev          # local dev
npm run check        # lint + typecheck + build + internal link check (run before every push)
npm run screenshots  # full-page screenshots at 1440 / 768 / 390 -> docs/screenshots/
npm run lighthouse   # Lighthouse mobile on the built export -> docs/lighthouse/
```

Lighthouse and screenshots serve the `out/` folder with gzip on `localhost:417x`; run `npm run build` first.

## Deploying to Vercel

Connect the repo to a Vercel project (framework preset: Next.js). The static export is auto-detected; `vercel.json` adds the staging headers and the two redirects. Set the production branch to this branch for the staging URL.

## Placeholders to replace at signing

| What | Where | Notes |
|---|---|---|
| "Book Now" link (`#book`) | `lib/site.ts` → `links.book` | One constant used by every button, header and the mobile bar. Swap for the GoHighLevel booking link. |
| GoHighLevel form | `components/GhlFormPlaceholder.tsx` | Rendered on the homepage contact section and `/contact-us/`. Replace the inner markup with the GHL embed. |
| Patient forms (EN/ES) | `lib/site.ts` → `links.patientForms`; `/patient-resources/patient-forms/` | Live site links both to one Weave form. |
| Special offers | `lib/data/insurance.ts` → `offers` | All three live offers expired Aug 31, 2024. Shown with a "placeholder" badge until confirmed. |
| Dr. Nasserifar bio | `lib/data/team.ts` | Live site says "coming soon". |
| Gallery captions | `lib/data/gallery.ts` | 14 real cases, no treatment labels on the live site. |
| Reviews feed | `/patient-resources/reviews/` | Live site uses a DentalQore widget; replace with a Google reviews embed. |
| Tracking | `app/layout.tsx` | No GA4/GTM/pixels on staging. Live site uses GA4 `G-82XJ64Q8YF`. |
| Go live | `NEXT_PUBLIC_STAGING=false` + remove `X-Robots-Tag` header in `vercel.json` | Flips every page to `index, follow`. |

## Docs

- `docs/01-research.md` – crawl of the live site, platform, tracking, SEO issues, baseline Lighthouse.
- `docs/02-design-plan.md` – brand tokens, type, homepage section plan.
- `docs/03-staging-report.md` – what changed, before/after scores, what we need from the practice.
- `docs/screenshots/` – before (live) and after (staging) captures at 1440 / 768 / 390.
- `docs/lighthouse/` – raw Lighthouse JSON, before and after.
