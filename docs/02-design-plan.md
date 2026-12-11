# Highlandtown Dental Group – Design Plan (one page)

> **Revised 2026-12-09.** The first build used a navy/green, serif-led look. Kia's feedback: it read as old-school and did not resemble the two inspiration builds, https://ideal-dental-solutions.vercel.app/ and https://valencia-dentistry-git-claude-preview-audit-ttr15.vercel.app/. This revision adopts their design language outright (one light sans, warm neutral surfaces, photo-led full-bleed sections, pill buttons, underlined uppercase links, floating mobile pill bar) with Highlandtown's own logo, photos, copy and a deep harbor-slate dark tone instead of Valencia's olive.

**Positioning:** "Your neighborhood dentist on Eastern Avenue." Calm, editorial, Baltimore-local, bilingual-friendly.

## Brand
| Token | Value | Use |
|---|---|---|
| Warm | `#E6E2DA` | main section surface (greige) |
| Off-white | `#F7F5EF` | header, alternate sections, cards |
| Slate 900 / 800 / 700 | `#1A3652` / `#21476B` / `#2B5A86` | dark sections (hero, cost band, insurance, footer, mobile bar), overlays, text links: the logo's blue (`#4A7BA9`) deepened |
| Lime 500 / 600 | `#46B852` / `#3EA84A` | every primary button (dark-blue text on lime), check marks, bullets: the logo's green, unchanged |
| Lime 300 / 700 | `#9BE39F` / `#27773A` | eyebrows and icons on dark; icons and small text on light |
| Ink 900 / Grey 600 | `#2E2E2E` / `#5E5E57` | headings and body |
| Grey 300 | `#C8C6BE` | hairline dividers |

> **Brand revision (2026-12-11).** Kia: "dark blue and lime green, keep the greige background, change the CTAs and all to lime green, keep the blue on the logo, we can't do too much color." So the surfaces are unchanged, every dark section is now the logo's blue deepened, every primary button is lime with dark-blue text (contrast 4.7:1), and the logo itself is untouched. Color is limited to buttons, icons, eyebrows on dark and the dark bands.

**Type:** **Urbanist** everywhere (300–600), self-hosted through next/font. Headings regular weight, modest sizes (H1 54/36 px, H2 36/28 px), 11 px tracked uppercase eyebrows. Radii 10 px; buttons are pills.

**Imagery:** the practice's own photos only, upscaled 2x–3x with Real-ESRGAN (general-x4v3): storefront (hero, About, OG), three first-visit photos and the team photo (home bands, pillars, category/service asides, About), four portraits, 14 before/after cases. No stock photography; where no real photo fits (service cards, inner-page heroes, Invisalign) the section is typographic.

## Homepage (in order)
1. **Header** (80 px, off-white) – logo, uppercase nav (About, Services ▾, Patients ▾, Gallery, Contact), underlined "Schedule Appointment", phone. Mobile: phone icon + hamburger, and a floating dark pill bar **Call | Book a visit | Directions**.
2. **Hero** – full-bleed photo under a slate wash, Google-rating chip, "The Art of Beautiful, Healthy Smiles", one line of subcopy, outline "Schedule Appointment" + white "Call 410-327-5488". On mobile the storefront photo sits above a dark copy panel.
3. **"Exceptional Smiles. Only at Highlandtown Dental Group."** – centered heading and three edge-to-edge photo columns (planned before we begin / built to last / care in your language).
4. **Photo band** – Baltimore rowhouses, "A new standard in Baltimore dentistry", underlined "Schedule a consultation".
5. **Services** – six photo cards (eyebrow, name, +) and "Explore all our services".
6. **Before and after** – draggable compare slider (keyboard accessible) with a six-case thumbnail picker; link to the full gallery.
7. **Meet Dr. Barekatain** – copy left, large portrait right, "Book a visit" + "More about the practice"; the three associates in a quiet row.
8. **New-patient offer** – slim band between hairlines; the $99 offer stays a marked placeholder.
9. **Reviews** – "Trusted by Baltimore families", 4.8 Google badge, horizontal scroll-snap rail of review cards with the Google mark.
10. **Insurance & financing** – dark slate band: 16 PPO plans, white logo wall, HSA/FSA, CareCredit, no checks.
11. **FAQ** – hairline accordion (6 questions) → FAQPage schema.
12. **Smile Reimagined** – centered CTA fading into a three-step photo band (book / transform / feel the difference).
13. **Visit** – address, phone, hours, directions + booking buttons, click-to-load map, GoHighLevel form placeholder.
Footer: dark slate "Book your visit at Highlandtown Dental Group." band, four link columns, hours and location, social, trademark line, Privacy/Cookie links, "Staging preview" label.

## Templates
- **Service page** (18 pages, one template): photo hero with breadcrumb, intro + "when would I need it", photo + benefits aside, hairline step grid, FAQ, patient review, related services, quiet closing CTA. Category pages list their sub-services.
- **About, Contact, Patient Resources hub, Financial Options, Patient Forms, Gallery, Reviews, Special Offers, Blog index + 2 posts, Privacy, Cookie Policy** – simple content template.
- All 39 live URLs kept with trailing slashes. Proposed: `/services-frame-2/` and `/category/uncategorized/` kept but served as thin pages that redirect (vercel.json 301) to /services/ and /patient-resources/blog/ — say if you'd rather keep them as real pages.

## Tech
Next.js (static export, trailingSlash), Tailwind v4, TypeScript, data in `lib/data/*.ts` (practice, services, team, reviews, faqs, gallery, insurance) shaped for a later Sanity schema. Schema.org: Dentist (NAP, hours, geo, sameAs, aggregateRating) on every page, FAQPage on home + service pages, BreadcrumbList on inner pages. Staging: `noindex, nofollow` meta + `X-Robots-Tag` header in vercel.json. Placeholders: Book Now → `#book` (one constant), GoHighLevel form → `<GhlFormPlaceholder />` component on Contact + homepage, review links → Google Maps URL.
