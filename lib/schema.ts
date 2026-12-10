import { practice, fullAddress } from "./data/practice";
import { team } from "./data/team";
import { siteUrl } from "./site";
import type { Faq } from "./data/types";

const abs = (p: string) => `${siteUrl}${p}`;

const dayMap: Record<string, string> = {
  Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday", Friday: "Friday", Saturday: "Saturday", Sunday: "Sunday",
};

export function dentistSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness"],
    "@id": `${siteUrl}/#dentist`,
    name: practice.name,
    url: siteUrl,
    telephone: `+1-${practice.phone}`,
    image: abs("/images/office/storefront-1542.webp"),
    logo: abs(practice.logo),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: practice.address.street,
      addressLocality: practice.address.city,
      addressRegion: practice.address.regionShort,
      postalCode: practice.address.postalCode,
      addressCountry: practice.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: practice.geo.lat, longitude: practice.geo.lng },
    hasMap: practice.mapsUrl,
    openingHoursSpecification: practice.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: dayMap[h.day], opens: h.open, closes: h.close })),
    sameAs: [practice.social.facebook, practice.social.instagram, practice.social.twitter, practice.mapsUrl],
    aggregateRating: { "@type": "AggregateRating", ratingValue: practice.rating.value, reviewCount: practice.rating.count },
    areaServed: [practice.address.city, ...practice.serviceAreas].map((n) => ({ "@type": "City", name: n })),
    availableLanguage: ["en", "es"],
    employee: team.map((d) => ({ "@type": "Person", name: `Dr. ${d.name}${d.credentials ? `, ${d.credentials}` : ""}`, jobTitle: d.role })),
    description: `${practice.name} at ${fullAddress}: ${practice.tagline}`,
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { "@id": `${siteUrl}/#dentist` },
  };
}
