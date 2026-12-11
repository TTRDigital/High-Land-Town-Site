// Typed content model. Shaped so each type can map 1:1 to a Sanity document later.

export type Hours = { day: string; open: string | null; close: string | null; label: string };

export type Practice = {
  name: string;
  legalName: string;
  tagline: string;
  phone: string; // display
  phoneHref: string; // tel:
  address: { street: string; city: string; region: string; regionShort: string; postalCode: string; country: string };
  geo: { lat: number; lng: number };
  mapsUrl: string;
  mapsEmbedUrl: string;
  hours: Hours[];
  social: { facebook: string; instagram: string; twitter: string };
  rating: { value: number; count: number; source: string };
  serviceAreas: string[];
  languages: string[];
  liveSiteUrl: string;
  logo: string;
};

export type Provider = {
  slug: string;
  name: string; // as shown on live site
  credentials: string; // DDS / DMD / ''
  role: string;
  photo: string;
  bio: string;
  /** true when the live site has no real bio */
  bioIsPlaceholder?: boolean;
};

export type Faq = { q: string; a: string };

export type ServiceCategory = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  intro: string;
  metaDescription: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export type Service = {
  slug: string;
  /** category slug or null for a top-level service like /services/invisalign/ */
  category: string | null;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  whenNeeded: string;
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
  image?: string;
  featured?: boolean;
  related?: string[]; // slugs
};

export type Review = { name: string; text: string; rating: 5; source: string; service?: string };

export type GalleryCase = { id: number; label: string; before: string; after: string; before2?: string; after2?: string };

export type Insurer = { name: string; logo?: string };

export type Offer = { title: string; detail: string; terms: string; placeholder: boolean; sourceImage: string };

export type Post = { slug: string; title: string; metaTitle: string; date: string; excerpt: string; body: string[] };

/** Long-form content for a service page, keyed by service slug in lib/data/details. */
export type ServiceDetail = {
  /** Heading for the overview block; defaults to "What is {service}?" */
  overviewTitle?: string;
  /** 2–3 plain-language paragraphs explaining the treatment */
  overview: string[];
  /** Heading for the options block, e.g. "Types of dental implants" */
  optionsTitle: string;
  /** 4–8 options, types or benefits, each with a short explanation */
  options: { title: string; text: string }[];
  /** "You may be a good candidate if…" checklist, 4–6 items */
  candidates: string[];
  /** Before your appointment, 3–4 items */
  before: string[];
  /** After your appointment / aftercare, 3–5 items */
  after: string[];
  /** One paragraph on cost and insurance: no figures, no promises */
  cost: string;
  /** 6 questions and answers; replaces the short list in services.ts */
  faqs: Faq[];
};
