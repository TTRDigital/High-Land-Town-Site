# Highlandtown Dental Group – Section-by-section audit

Audited 2026-12-09 against the current build (41 generated pages, 39 inventoried live URLs + 404 + `_not-found`). Method: every page rendered from `out/`, its `<title>`, meta description, heading outline, every `<img>` (source, natural size, alt) and every "Placeholder" label extracted by script (`scripts`-free one-off, output in this doc), then each section checked by eye at 1440 / 768 / 390 (`docs/screenshots/`). Rules applied: no stock photography, no low-resolution image, every photo relevant to the text beside it, no invented facts.

## 1. Imagery: what is real, what was removed, what was upscaled

**Source of truth:** the live site serves 38 images in total. Of these, 8 banner photos (`banner-*.webp`) and 6 service photos (`services/*.webp`) plus `misc/invisalign.jpg` were vendor stock (DentalQore theme assets, identical files on other DentalQore client sites). All 15 were **deleted** from the repo and no longer appear anywhere.

What remains is the practice's own material, every file **upscaled with Real-ESRGAN (realesr-general-x4v3, CPU)** from the only originals that exist, then downsized with Lanczos to 2x–3x of the original and re-encoded as WebP q85. The first pass used the x4plus model and produced painterly, over-sharpened skin and fabric; it was rejected and every image was regenerated with the general model, blended 80–85 % with a plain Lanczos resize on photos with faces (portraits, office photos) and 100 % on the storefront, gallery, map and logos, which keeps detail natural rather than synthetic:

| Asset | Live original | Now | Used where |
|---|---|---|---|
| Storefront on Eastern Ave | 771 × 746 | 1542 × 1492 (+ 1000 × 968 for tablets, 640 × 619 for phones) | Home hero (all breakpoints), About, Open Graph image, schema |
| `firstvisit_photo1` (dentist treating) | 500 × 644 | 1044 × 1344 (+ 835 × 1075 for phones and small slots) | Home "A new standard" band, Restorative hub + 6 restorative service pages, About "What to expect" |
| `firstvisit_photo2` (team member at work) | 303 × 401 | 909 × 1203 | Home pillar "Care in Your Language", About "What to expect" |
| `firstvisit_photo3` (team at the charting screen) | 303 × 236 | 909 × 708 | Home pillar "Planned Before We Begin", Technology hub + 4 technology service pages, About |
| `faq_photo` (two smiling team members) | 500 × 567 | 1395 × 1582 | Home "Smile Reimagined" steps band, General & Family hub + 5 general service pages |
| 4 doctor portraits | 476 × 574 | 952 × 1148 | Home doctor section, About team |
| 32 before/after photos (14 cases) | 450 × 245 (two at 450 × 187 / 183) | 1125 × 612 (1125 × 468 / 458) | Home compare slider + gallery page; Case 11 "after" also as the Cosmetic hub / veneers / whitening photo and the home "Results You Can See" pillar |
| Logo (header, footer) | 207 × 70 / 428 × 144 | general-x4v3 upscale, delivered at 144 px tall (3x the 48 px slot) as WebP | Header, footer |
| Map tile | 548 × 527 | 1096 × 1054 | Click-to-load map on home and contact |
| 12 insurer logos | 212–277 px wide | unchanged (rendered at 32 px tall, so already 2–3x) | Insurance band, financial options |
| 3 offer graphics (expired) | 1127 px wide | not rendered (text version with placeholder label) | Special offers page |

Verification: contact sheets of all 44 regenerated files (portraits, office, gallery, logos) were compared against the originals and the rejected x4plus output by eye; skin, hair and fabric now read as photographs, the sign lettering is clean, and there is no halo or painterly smoothing. Each `<Image>` now declares the real natural size so Next computes the right aspect box.

**Not available anywhere:** per-treatment clinical photos (implants, whitening etc.), treatment-room/wide office shots, children or family patients. Rather than fake them, the six service cards on the home page are typographic, inner-page heroes are a plain warm band, and the Invisalign page has no photo. These are listed under "Media" in `docs/03-staging-report.md` as things to request from the practice.

## 2. Global elements (every page)

| Section | Content source | Findings | Fix |
|---|---|---|---|
| Header | Nav mirrors the live site's menu; logo = practice logo | Logo served at 207 px for a 48 px slot (1.5x on retina) | HD logo swapped in |
| Mobile menu | `<details>` with nested submenus, Schedule + Call buttons | OK | — |
| Floating phone bar (Call / Book / Directions) | Phone and Maps link from live site; Book is the `#book` placeholder | Hero's second "Call" pill duplicated the bar inside the first phone screen | Hero "Call" button hidden below 640 px |
| Footer book band | — | OK | — |
| Footer columns | Address, phone, hours from the live site; social links verified | Hours wrapped mid-line in a 2/12 column | Hours now `nowrap` in a 3/12 column; logo column 3/12 |
| Fine print | Invisalign trademark line, service-area list from the live site | OK | — |
| Metadata | `pageMetadata()` in `lib/site.ts` | **Every inner page title carried the suffix twice** ("… \| Highlandtown Dental Group \| Highlandtown Dental Group") because the layout template re-appended it; 11 descriptions were over 160 chars; titles up to 113 chars | Titles set as `absolute`; all descriptions ≤ 160; all titles ≤ 70 (most ≤ 62); blog posts and category hubs got dedicated short titles/descriptions |
| Robots | `isStaging` + `X-Robots-Tag` in `vercel.json` | noindex on every page, as required | — |
| Schema | Dentist / BreadcrumbList / FAQPage / MedicalProcedure / BlogPosting | Uses the 4.8 / 822 rating published on the live site | Flagged for confirmation at launch |

## 3. Home (`/`)

| # | Section | Copy source | Image | Findings → fix |
|---|---|---|---|---|
| 1 | Hero | New copy; rating chip = live-site figure | Storefront HD, sign kept in frame at every width | Stock "smiles" banner removed. `<br>` inside the h1 read as "ofBeautiful" to screen readers → space added. Hero `Call` pill hidden on phones (floating bar has it) |
| 2 | Three pillars | New copy, facts from live site (CBCT, iTero, Spanish forms, endodontist) | Charting screen → "Planned Before We Begin"; Case 11 after → "Results You Can See"; team member at work → "Care in Your Language" | Stock implant photo removed; each photo now matches its claim; alts rewritten to say what is actually in the photo |
| 3 | "A new standard" band | New copy | Dentist treating (HD), positioned so the face is in frame | Stock row-house banner removed; crop fixed (was cutting the eyes) |
| 4 | Services grid | Service names/taglines from the service data | None (typographic cards, numbered, category eyebrow) | Six stock service photos removed |
| 5 | Before & after | 14 real cases, no treatment labels (none on the live site) | HD pairs in the compare slider + thumbnails | Thumbnails are `aria-pressed` buttons with labels; images now 1350 px |
| 6 | Dr. Barekatain | Bio from the live site | Portrait shown at most 400 CSS px wide (the only public original is 476 px; the directory copies online are smaller, 202 px) + three associate thumbnails | **Placeholder: a high-resolution portrait is needed from the practice.** Searched the practice site, rankmydentist, WebMD/Vitals, Experience.com; Zocdoc and AEDIT refuse automated access; social profiles not scraped |
| 7 | New-patient offer | $99 exam + X-rays, expired 8/31/2024 on the live site | — | Shown with a single "Placeholder:" label (was doubled "Placeholder: Placeholder:") |
| 8 | Reviews rail | 10 real quotes from the live site | Google G mark | — |
| 9 | Insurance band | 16 PPO plans listed on the live site, 12 logos available | Logos at 32 px (2–3x source) | — |
| 10 | FAQ | 6 Q&As rewritten from the live site's FAQ section | — | Also emitted as FAQPage schema |
| 11 | Smile Reimagined steps | New copy | Two smiling team members (HD) behind the three steps | Stock garden banner removed |
| 12 | Visit / map / form | NAP + hours from live site; GHL form placeholder | Map tile HD, click-to-load | Heading "Visit Highlandtown Dental Group in Highlandtown" → "Visit us on Eastern Avenue" |

## 4. Service pages (18, `components/ServiceTemplate.tsx`)

> **Revised 2026-12-11.** Kia: "Service pages are super basic and not much content." Each page now carries 900–1,200 words in eleven sections, matching the depth of the Valencia implants page (overview paragraphs, types accordion, candidacy checklist with before/after lists, process, why-us, CTA band, six FAQs). Long-form copy lives in `lib/data/details/*.ts`, keyed by slug, so it can move to Sanity one document per service.

| Section | Content source | Notes |
|---|---|---|
| Hero band | Name, tagline from service data; breadcrumb | Lime primary button, outline secondary |
| Intro, "What is …?" (3 paragraphs), "When would I need …?" | `details.overview` + service data | General dental education; the only practice facts used are the ones on the live site (address, hours, phone, team make-up, kids 8+, English/Spanish, CBCT, 3D impressions, iTero, paperless, PPO plans, CareCredit) |
| Sticky aside | Category photo, 4 "why patients choose us" benefits, phone / hours / languages | Photo crop anchored at 20 % so faces stay in frame |
| Options / types (5–6 cards) | `details.options` | For technology pages the heading is "In practice" and lists uses |
| Candidacy checklist + Before / After accordions | `details.candidates`, `before`, `after` | Ends with "the only way to know for certain is an exam" |
| Steps (3–4) | Service data | OK |
| Cost and insurance (dark-blue band) | `details.cost` | No figures, no coverage promises; links to Financial options and Special offers |
| FAQ (6, FAQPage schema) | `details.faqs` | Replaces the earlier 3 |
| Patient review | Only where the live service page carries one (7 services) | OK |
| Related services, Final CTA | Service data | Acronyms and brands keep their case ("Ready to talk about CBCT imaging?") |
| Meta | `metaTitle` / `metaDescription` per service | Titles ≤ 66 chars, descriptions ≤ 160 |

Fabrication check on the new copy: no prices, no percentages, no awards, no credentials, no patient stories, no treatment-time or result guarantees, no brand names other than Invisalign, iTero and CareCredit; every sentence was reviewed against that list before the commit.

## 5. Service hubs (`/services/`, 4 category pages)

> **Revised 2026-12-11.** Each hub now adds a four-card "Why patients choose us for … care" grid (facts from the live site only) and a "questions we hear most" accordion built from the first FAQ of every treatment in the category, each pointing to that treatment's page, before the final CTA.

- `/services/`: 4 category blocks with the category photo, tagline, hairline list of services; standalone Invisalign block (no image, stock removed). Title 60 chars.
- Category pages: real category photo + alt describing it; services as cards with Plus icon; descriptions were the 165–212-char intros → dedicated `metaDescription` per category (≤ 160). Title for General & Family is 70 chars (the name itself is long); the rest ≤ 66.

## 6. About (`/about-us/`)

| Section | Findings → fix |
|---|---|
| Hero band | Stock row-house banner removed |
| "Your neighborhood dentist" + storefront | Storefront now 1600 px; copy from the live About page |
| Values 01–04 | Facts from live site (Spanish, technology list, neighborhoods) |
| Meet the team | 4 HD portraits; Dr. Nasserifar bio is a labelled placeholder (none on live site); Dr. Kim's first name (Kunhyung) from the live service pages |
| What to expect | Three real office photos (HD); alts corrected (photo 3 is the team at the charting screen, not "front desk") |
| Title | "About Our Dental Practice in Baltimore, MD" → "About Us \| Dentists in Baltimore, MD" (≤ 65 chars) |

## 7. Contact (`/contact-us/`)

- Hero band (stock removed), address / phone / full hours table, HD map tile, GHL form placeholder.
- Heading order was h1 → h3 (the form's heading) → now h2 via a `headingLevel` prop.
- Description 147 chars, title 61 chars.

## 8. Patient resources

| Page | Content | Findings → fix |
|---|---|---|
| `/patient-resources/` | 6 numbered cards | OK |
| `/patient-forms/` | English + Spanish forms | Both link to the `#patient-forms` placeholder (the live site uses one Weave form for both); labelled |
| `/financial-options/` | 16 PPO plans, 12 logos + CareCredit SVG, no-checks note, HSA/FSA | Description 164 → 150; title shortened to "Insurance & Financing" |
| `/special-offers/` | 3 expired offers as text, each with a placeholder label | Offer graphics (expired) intentionally not shown |
| `/reviews/` | 10 real quotes, rating chip | Chip was styled for a dark hero → given a card shadow on the warm band; title shortened |
| `/gallery/` | 14 cases, 32 HD images, before/after cards | Title shortened to "Before & After Smile Gallery" |
| `/blog/` + 2 posts | Live post text, lightly corrected | Post titles were 105–113 chars → short `metaTitle` per post; descriptions ≤ 160 |

## 9. Policies, stubs, 404

- `/privacy-policy/`, `/cookie-policy/`: text from the live site, sectioned with h2s. Titles now 48 / 47 chars.
- `/services-frame-2/`, `/category/uncategorized/`: "This page has moved" stubs, 308 redirects in `vercel.json`.
- `/404/`: on-brand, links to home / services / contact.

## 10. Still open (needs the practice)

1. Booking link and GHL form embed (`#book`, `GhlFormPlaceholder`).
2. Current offers with dates (all three published ones expired).
3. Dr. Nasserifar's bio; confirm titles for all four providers.
4. Treatment type + consent for the 14 gallery cases.
5. Real patient-form links (English / Spanish).
6. Confirmation of the 4.8 / 822 Google rating.
7. More photography: per-treatment, wider office, pediatric/family patients, hygienists. Everything on the site today is the practice's own 9 photos (plus portraits and gallery) upscaled; no stock will be used.
