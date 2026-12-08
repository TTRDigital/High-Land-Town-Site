import type { Metadata } from "next";
import { BadgePercent, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, links } from "@/lib/site";
import { offers, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Special Offers",
  description: `New patient, teeth whitening and Invisalign promotions at ${practice.name} in Baltimore, MD. Call 410-327-5488 to see if you qualify.`,
  path: "/patient-resources/special-offers/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Special Offers", path: "/patient-resources/special-offers/" }];

export default function SpecialOffersPage() {
  return (
    <>
      <PageHero eyebrow="Patients" title="Special offers" text="Looking to improve your smile but not sure you can afford it? Our promotions help you reach your smile goals at an affordable price." crumbs={crumbs} />
      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {offers.map((o) => (
            <li key={o.title} className="flex flex-col rounded-2xl bg-sand-100 p-6 shadow-card">
              <BadgePercent className="h-6 w-6 text-leaf-700" aria-hidden="true" />
              <h2 className="mt-3 text-2xl">{o.title}</h2>
              <p className="mt-2 flex-1 text-ink-700">{o.detail}</p>
              {o.placeholder && (
                <p className="mt-4 inline-flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span>{o.terms}</span>
                </p>
              )}
              <Button href={links.book} className="mt-5">Claim offer</Button>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink-700">
          To see if you qualify, call {practice.name} at <a className="font-semibold text-harbor-700 underline underline-offset-2" href={practice.phoneHref}>{practice.phone}</a> or schedule a consultation with Dr. Salar Barekatain or associates.
        </p>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
