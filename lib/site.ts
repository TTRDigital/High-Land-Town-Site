import type { Metadata } from "next";
import { practice } from "./data/practice";

/** Staging placeholders. Swap these once the practice signs. */
export const links = {
  /** PLACEHOLDER: replace with the GoHighLevel booking link (or Weave/NexHealth) once provided. */
  book: "#book",
  /** PLACEHOLDER: GoHighLevel form embed goes in components/GhlFormPlaceholder.tsx */
  ghlForm: "#contact-form",
  /** PLACEHOLDER: the live site's Weave form; replace with the practice's real intake form. */
  patientForms: "#patient-forms",
  /** Live Google Maps listing (public). Used for directions and "write a review". */
  reviews: practice.mapsUrl,
  directions: practice.mapsUrl,
};

/** Use a relative base so the static export works on any staging domain. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://high-land-town-site.vercel.app";

/** Staging builds are noindex. Set NEXT_PUBLIC_STAGING=false at launch (and remove X-Robots-Tag from vercel.json). */
export const isStaging = process.env.NEXT_PUBLIC_STAGING !== "false";

const titleSuffix = ` | ${practice.name}`;

export function pageMetadata(opts: { title: string; description: string; path: string; image?: string }): Metadata {
  const title = opts.title.includes(practice.name) ? opts.title : `${opts.title}${titleSuffix}`;
  return {
    title: { absolute: title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title,
      description: opts.description,
      url: opts.path,
      siteName: practice.name,
      type: "website",
      locale: "en_US",
      images: [{ url: opts.image ?? "/images/office/storefront-1600.webp" }],
    },
    // Staging: never let this site compete with the live site.
    robots: isStaging ? { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  };
}
