# Highlandtown Dental Group – Site Research (Step 1)

Crawled 2026-12-08 from https://www.highlandtowndentalgroup.com/ (sitemap + every page fetched, all 200 OK).

## Practice facts (verbatim from the live site – do not change)

| Field | Value |
|---|---|
| Name | Highlandtown Dental Group |
| Address | 3715 Eastern Avenue, Baltimore, MD 21224 |
| Phone | 410-327-5488 |
| Hours | Mon–Thu 9:00 a.m. – 6:00 p.m. · Fri 9:00 a.m. – 5:00 p.m. · Sat/Sun Closed |
| Geo | 39.2864299, -76.5659933 |
| Google Maps | https://maps.app.goo.gl/M9hbMtqzcucqvMQYA |
| Social | facebook.com/highlandtowndentalgroup · instagram.com/highlandtowndentalgroup · twitter.com/highlandtowndg |
| Rating (site schema) | 4.8 stars, 822 reviews (DentalQore review widget) |
| Service area | Baltimore + Canton, Dundalk, Essex, Federal Hill, Fells Point, Greektown, Locust Point, Rosedale |
| Languages | Storefront signage says "Se habla Español"; patient forms offered in English and Spanish |
| Pediatric note | "happy to treat children 8 years old and above" |

### Team (as listed on the homepage)
| Name | Title | Photo |
|---|---|---|
| Salar Barekatain, DDS | General dentist (lead; "Dr. Salar Barekatain and associates" everywhere) | public/images/doctors/dr-salar-barekatain.webp |
| Anil Reddy Manda, DMD | General dentist | public/images/doctors/dr-anil-reddy-manda.webp |
| Dr. Kim | Endodontist (no first name on site) | public/images/doctors/dr-kim.webp |
| Shanar Nasserifar | General dentist ("full bio coming soon") | public/images/doctors/dr-shanar-nasserifar.webp |

Also named in a review: hygienist "Elise".

Copy defects on the live site: Dr. Manda's and Dr. Kim's bios each refer to "Dr. Barekatain" mid-paragraph (copy/paste error); Dr. Nasserifar has no bio.

### Insurance (PPO, from /patient-resources/financial-options/)
Aetna, Ameritas, CareFirst (BlueCross BlueShield), Cigna, Connection Dental, Delta Dental, DenteMax, Dominion National, GEHA, Guardian, Humana, Lincoln Financial, MetLife, United Concordia, UnitedHealthcare, Sun Life Financial.
Payment: cash and major credit cards, **no checks**, CareCredit financing, HSA/FSA accepted. Logos for 12 of 16 plans downloaded to public/images/insurance/.

### Offers (/patient-resources/special-offers/) – ALL EXPIRED (Aug 31, 2024), shown only as images
- New Patient Special: comprehensive exam + X-rays for $99
- In-office teeth whitening for $399 (new patients, must have exam + cleaning, cavity-free)
- $500 off Invisalign + free consultation + complimentary whitening on completion
→ Treat as **placeholders**; need current offer from the practice.

### Reviews on the homepage (5 real, public quotes)
Joseph · Abdul · Karlton G. · Kay L. · Gloria C. (full text in lib/data once built). Reviews page itself is just a DentalQore widget.

### Gallery
14 real before/after cases (cases 13 and 14 have two angles each) at public/images/gallery/case-N-before|after.webp. No captions/treatment labels on the live site.

### Videos
- Homepage hero: Vimeo 1030139959 (practice video). About page: Vimeo 1024544062.
- Service pages embed DentalQore stock education videos (media.dentalqore.com) – vendor content, cannot be reused.

## Platform, forms, tracking
- **CMS:** WordPress 7.1.3, DentalQore "charlie-child" theme (DentalQore is the vendor), All in One SEO 5.0.3. Not Elementor.
- **Fonts:** Playfair Display + Open Sans. **Colors:** deep green panels, tan/gold accents, blue buttons; logo is lime-green tooth + blue swoosh + blue wordmark.
- **Booking:** "Request Appointment" buttons → Weave form (forms.wv3.io, formId b4e7cd4c…). No online scheduler. Patient forms (English and Spanish buttons) both link to that same Weave form.
- **Reviews:** DentalQore review embed (app.dentalqore.com/embed/review, app=448532856).
- **Tracking:** GA4 `G-82XJ64Q8YF` via gtag (DentalQore's script also fires GA4 "Click to Call" and appointment-link events). No GTM container, no Meta pixel, no call tracking, no Clarity/Hotjar.
- **Other:** DentalQore cookie banner, Pojo "One Click Accessibility" widget, Google Maps iframe + GA iframe loaded on **every** page, 520 KB HTML on the homepage.
- **Robots:** all pages index,follow. robots.txt blocks theme/plugin dirs.

## SEO issues found
1. ~17 meta descriptions contain broken shortcodes: "dental practice in , , and…", "At , we…".
2. Title tags are mostly "Page – Highlandtown Dental Group" with no keyword/location (6 service pages were hand-optimised, the rest not).
3. Image alt text is wrong on many images (insurance logos all say "Meet the Dr. Barekatain…").
4. Thin/empty pages indexed: /services-frame-2/ (empty "Services Frame"), /category/uncategorized/, /patient-resources/special-offers/ (expired image-only offers), /patient-resources/reviews/ (widget only).
5. Schema: a single Dentist block exists (good NAP + hours), but no FAQPage, BreadcrumbList or per-service schema.
6. Blog has 2 posts, last updated Feb 2024.

## Page inventory (39 URLs, all kept in the rebuild)
See docs/pages.csv for URL · title · meta description · H1.

## Baseline Lighthouse (live site, mobile, 2026-12-08)
Performance 82 · Accessibility 90 · Best Practices 75 · SEO 92. LCP 2.3 s, TBT 610 ms, CLS 0.045, 702 KiB. Raw report: docs/lighthouse/before-live-site-mobile.json. Screenshots: docs/screenshots/before-live-*.png.
