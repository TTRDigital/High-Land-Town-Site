# Highlandtown Dental Group – Design Plan (one page)

**Positioning:** "Your neighborhood dentist on Eastern Avenue." Warm, modern, Baltimore-local, bilingual-friendly. Same structure and polish as the Ideal Dental build (sticky header, editorial hero, trust bar, cards, B/A slider, FAQ, 3-step CTA, dark footer) but Highlandtown's own identity: harbor blue + leaf green from their logo, not Ideal's cream/orange.

## Brand
| Token | Value | Use |
|---|---|---|
| Navy 900 | `#0B2E4A` | hero/footer backgrounds, headings on light |
| Harbor 700 | `#12476E` | section panels, secondary buttons |
| Harbor 500 | `#1F7AC2` | links, icons, hover (from logo swoosh) |
| Leaf 600 | `#1E8E4E` | primary CTA ("Book Now"), checkmarks (white text 4.7:1) |
| Leaf 100 | `#E3F4EA` | badges, light accents |
| Mist | `#F4F8FA` | alternating section background |
| Ink | `#15202B` | body text |
| Sand | `#F7F1E8` | one warm band (offer section) so the page isn't all cool tones |

**Type:** Headings **Fraunces** (warm serif, optical sizing; distinct from Ideal's Urbanist and the old Playfair). Body/UI **Manrope**. Both self-hosted through next/font (no Google hotlink). Scale: 56/44/32/24 headings, 17 px body on desktop, 16 px mobile.

**Imagery:** real storefront photo (hero), 4 real doctor portraits, 14 real before/after cases, real insurance logos, existing service photos. Rounded-2xl cards, soft shadows, subtle green/blue gradient accents. Lucide icons.

## Homepage (in order)
1. **Sticky header** – logo, 6 nav items (About, Services ▾, Patient Resources ▾, Gallery, Reviews, Contact), phone, green "Book Now". Mobile: hamburger + sticky bottom bar **Call | Book**.
2. **Hero** – H1 "Dentists in Baltimore, MD" + "Comfort. Clarity. Lasting Results." (their line), 2-sentence subcopy, Book Now + call 410-327-5488, 3 proof chips (4.8★ · 822 reviews, Same-day emergencies, Se habla Español). Storefront photo.
3. **Trust bar** – 4.8★ Google rating · Accepting new patients · 16 PPO plans accepted · Mon–Fri hours.
4. **Services grid** – 6 featured cards (Implants, Crowns, Whitening, Veneers, Invisalign, Emergency) + "View all 20 services".
5. **Meet the doctors** – Dr. Barekatain featured, 3 associates in a row, link to About.
6. **New-patient offer** – warm "Sand" band. $99 exam + X-rays as **placeholder marked "confirm current offer"** (live offer expired 8/31/2024).
7. **Before & after** – slider with 6 of the 14 real cases, link to Gallery.
8. **Insurance & financing** – logo wall (12 logos) + text list of remaining 4, CareCredit, HSA/FSA, "no checks".
9. **Testimonials** – 5 real homepage reviews, star marks, "Read more / Write a review" (links to Google).
10. **FAQ** – their 4 existing FAQs + 2 more (emergencies, Spanish) → FAQPage schema.
11. **Map, hours & contact** – embedded map (lazy, click-to-load), hours table, address, phone, GoHighLevel form placeholder.
12. **Final CTA** – navy band "Ready for a healthier smile?" Book Now + Call.
Footer: NAP, hours, service links, social, Invisalign trademark line, Privacy/Cookie links, "Staging – not live" badge.

## Templates
- **Service page** (20 pages, one template): breadcrumb, H1 + intro (rewritten from live copy), 4 benefits, "What to expect" 3–4 steps, FAQ (3), related services, CTA. Category pages list their sub-services.
- **About, Contact, Patient Resources hub, Financial Options, Patient Forms, Gallery, Reviews, Special Offers, Blog index + 2 posts, Privacy, Cookie Policy** – simple content template.
- All 39 live URLs kept with trailing slashes. Proposed: `/services-frame-2/` and `/category/uncategorized/` kept but served as thin pages that redirect (vercel.json 301) to /services/ and /patient-resources/blog/ — say if you'd rather keep them as real pages.

## Tech
Next.js (static export, trailingSlash), Tailwind v4, TypeScript, data in `lib/data/*.ts` (practice, services, team, reviews, faqs, gallery, insurance) shaped for a later Sanity schema. Schema.org: Dentist (NAP, hours, geo, sameAs, aggregateRating) on every page, FAQPage on home + service pages, BreadcrumbList on inner pages. Staging: `noindex, nofollow` meta + `X-Robots-Tag` header in vercel.json. Placeholders: Book Now → `#book` (one constant), GoHighLevel form → `<GhlFormPlaceholder />` component on Contact + homepage, review links → Google Maps URL.
