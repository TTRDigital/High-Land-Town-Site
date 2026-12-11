# Highlandtown Dental Group – Staging Report

**Status:** live on staging at **https://high-land-town-site.vercel.app** (Vercel project `high-land-town-site`, team ttr15, production branch `claude/epic-keller-73kcju`). Re-verified 2026-12-09 after the imagery revision (commit d723784 deployed): all 39 inventoried URLs answer 200 (the two legacy URLs 308-redirect), `X-Robots-Tag: noindex, nofollow, noarchive` and the matching meta tag on every page, no console errors or failed requests on five pages at 1440 / 768 / 390, all stock image paths 404, HD files served (desktop hero 2400 px, phone hero 1000 px). Lighthouse mobile on the live URL: 99 / 100 / 100 / 66 (SEO 66 is the intended noindex), LCP 2.1 s, CLS 0, 581 KiB. Screenshots: `docs/screenshots/live-staging-*.png`; report: `docs/lighthouse/live-staging-home-mobile.json`.

## Brand and content revision (2026-12-11)
Kia's feedback: the site should use the logo's colors (dark blue and lime green) while keeping the greige backgrounds, with the CTAs in lime and the logo untouched; service pages were "super basic"; Dr. Barekatain's portrait was blurry and a better one should be found online.
- **Color:** surfaces unchanged; dark sections are now the logo blue deepened (`#1A3652`), every primary button is lime (`#46B852`) with dark-blue text, accents on dark are a light lime. Nothing else gained color. Logo files unchanged.
- **Service pages:** every one of the 18 treatment pages grew from ~250 to 900–1,200 words across eleven sections (overview, options, candidacy, before/after, steps, cost and insurance, six FAQs, review, related). Content is general dental education plus facts already on the live site; nothing invented. The four hub pages gained a why-us grid and a hub FAQ.
- **Portrait:** no larger public photo exists. The practice site serves a 476 px original; the only directory copies found are 202 px; Zocdoc and AEDIT block automated access and social profiles were not scraped. The portrait is now shown no larger than 400 CSS px so it stays crisp, and a high-resolution original is on the list of things needed from the practice.

## Imagery revision (2026-12-09, later)
All vendor stock photos (8 banners, 6 service photos, 1 Invisalign graphic) were removed. Every remaining image is the practice's own and was upscaled with Real-ESRGAN (general-x4v3 model, delivered at 2x–3x, blended with Lanczos on faces) before use; photos were re-matched to the copy beside them. A section-by-section audit of every page, with the fixes it produced (duplicated title suffix, long descriptions, heading order, alt text, crops), is in `docs/04-section-audit.md`.

## Design revision (2026-12-09)
The first build was restyled to match the two inspiration builds (Ideal Dental Solutions and Valencia Dentistry): Urbanist type, warm greige/off-white surfaces, a deep harbor-slate dark tone, full-bleed photo heros and bands, photo-led cards, a draggable before/after compare slider, a Google-review rail, a floating Call / Book / Directions pill on phones and the dark "Book your visit" footer band. Every URL, all facts and all placeholders are unchanged; see `docs/02-design-plan.md` for the token table and section order.

## What changed vs. the old site

**Design**
- New identity built from their own logo: a deep harbor-slate dark tone, warm greige/off-white surfaces and a sage accent. One typeface, Urbanist, self-hosted via next/font (no Google Fonts requests).
- Homepage (revised order): full-bleed photo hero → three-pillar intro → Baltimore photo band → 6 photo service cards → before/after compare slider → Dr. Barekatain → new-patient offer → Google review rail → insurance band → FAQ → three-step "Smile Reimagined" band → visit/map/form. Sticky header, floating Call / Book / Directions pill on phones.
- One service template for all 18 services: intro, "when would I need it", 4 benefits, step-by-step process, 3 FAQs, patient review (where the live site has one), related services, CTA. Four category hubs.
- Real content only: 4 doctor portraits, 14 real before/after cases, 12 insurer logos, 10 real patient quotes from the live site. Nothing invented; gaps are labelled placeholders.

**Speed (Lighthouse mobile, simulated slow 4G)**

| | Live site (before) | Staging (after) | Launch state* |
|---|---|---|---|
| Performance | 82 | 93 (home, after HD imagery) / 96 (service page) | 92 |
| Accessibility | 90 | 100 | 100 |
| Best practices | 75 | 100 | 100 |
| SEO | 92 | 66 (noindex, by design) | 100 |
| LCP | 2.3 s | 3.1 s simulated (0.2 s observed) | |
| Total blocking time | 610 ms | 120 ms | |
| CLS | 0.045 | 0 | |
| Page weight | 702 KiB | 590 KiB (HD photos; phones get 1000-px variants) | |

\* Launch state = same build with `NEXT_PUBLIC_STAGING=false` and no `X-Robots-Tag`. Raw reports in `docs/lighthouse/`.
Note: the simulated LCP is dominated by Next.js framework JavaScript in Lighthouse's model; the observed LCP on the built page is ~0.2 s. Vercel's CDN + Brotli will improve on the local gzip test server.

**SEO fixes**
- All 39 live URLs preserved with trailing slashes (`docs/pages.csv`); `/services-frame-2/` and `/category/uncategorized/` kept and 301'd.
- Rewrote every title tag and meta description (the live site had ~17 descriptions with broken shortcodes like "in , ,").
- Schema: `Dentist`/`LocalBusiness` with NAP, geo, hours, sameAs, aggregateRating and staff on every page; `FAQPage` on home and all service pages; `BreadcrumbList` on every inner page; `BlogPosting` on posts; `MedicalProcedure` on services.
- Fixed wrong alt text (insurance logos were "Meet the Dr. Barekatain…"), fixed the Manda/Kim bios that referenced Dr. Barekatain, added Dr. Kim's full name (Kunhyung Kim, DMD, from their service pages).
- Removed the per-page Google Maps iframe and GA iframe; map is click-to-load.
- Skip link, focus styles, 44 px tap targets, WCAG AA contrast (green darkened to #177a43).

## Where the placeholders are
See README "Placeholders to replace at signing". Short version: `lib/site.ts` (Book Now link, patient forms), `components/GhlFormPlaceholder.tsx` (GHL form), `lib/data/insurance.ts` (offers), `lib/data/team.ts` (Dr. Nasserifar bio).

## What we need from the practice to go live
1. **Booking:** GoHighLevel booking link (or their Weave/NexHealth scheduler) and the GHL form embed.
2. **Offers:** current new-patient, whitening and Invisalign offers with expiry dates (all published ones expired 8/31/2024).
3. **Team:** a high-resolution portrait of Dr. Barekatain (the only public one is 476 px and looks soft on retina screens) and ideally of all four providers; Dr. Shanar Nasserifar's bio; confirm titles and credentials for all four providers; any hygienists to feature.
4. **Gallery:** treatment type per before/after case (14 cases) and consent confirmation.
5. **Patient forms:** real English and Spanish intake form links or PDFs.
6. **Reviews:** Google Business Profile access (or place ID) for a live reviews embed; confirm the 4.8 / 822 figure.
7. **Tracking:** GA4 property access (`G-82XJ64Q8YF`), any Google Ads / Meta pixel IDs, call-tracking number if used.
8. **Media:** the two Vimeo videos (hero 1030139959, office tour 1024544062) if they own them; any additional office/team photos. The site uses only the practice's own 9 photos, 4 portraits and 32 gallery images, each upscaled 2x–3x with Real-ESRGAN (general-x4v3) from the live site's small originals (no stock photography anywhere); more originals would still help.
9. **Domain:** DNS access at launch, plus a 301 map confirmation (URLs are already identical).
10. **Service copy:** the cost paragraphs on the technology pages (CBCT, 3D impressions, iTero) describe how imaging is usually billed in general practice; confirm they match the office's own fee policy. Likewise the "endodontist or general dentist" note on the root canal page.
11. **Legal:** confirm privacy/cookie policy text and the "Your Privacy Choices" consent tool they want.
