import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Patient Resources",
  description: "Patient forms, financial options, special offers, reviews, smile gallery and blog from Highlandtown Dental Group in Baltimore, MD.",
  path: "/patient-resources/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }];

const items = [
  { href: "/patient-resources/patient-forms/", n: "01", title: "Patient Forms", text: "Complete your new-patient forms online before your visit, in English or Spanish." },
  { href: "/patient-resources/financial-options/", n: "02", title: "Financial Options", text: "16 PPO plans accepted, CareCredit financing, HSA/FSA." },
  { href: "/patient-resources/special-offers/", n: "03", title: "Special Offers", text: "Promotions for new patients, whitening and Invisalign." },
  { href: "/patient-resources/reviews/", n: "04", title: "Reviews", text: "What Baltimore patients say about their visits." },
  { href: "/patient-resources/gallery/", n: "05", title: "Smile Gallery", text: "Real before-and-after cases from our office." },
  { href: "/patient-resources/blog/", n: "06", title: "Blog", text: "Tips and news from our dental team." },
];

export default function PatientResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Patients" title="Patient resources" text="We want to make things as easy as possible for our patients. Here's everything you need before, during and after your visit." crumbs={crumbs} photo="garden" />
      <section className="section bg-offwhite">
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ href, n, title, text }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full items-start justify-between gap-4 rounded-lg bg-warm p-6 transition hover:shadow-card">
                <span>
                  <span className="eyebrow">{n}</span>
                  <h2 className="mt-3 text-xl">{title}</h2>
                  <p className="mt-2 text-sm text-grey-600">{text}</p>
                </span>
                <Plus className="mt-1 h-4 w-4 shrink-0 text-grey-600 transition group-hover:rotate-90" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
