import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow="Patients" title="Special offers" text="Looking to improve your smile but not sure you can afford it? Our promotions help you reach your smile goals at an affordable price." crumbs={crumbs} photo="garden" />
      <section className="section bg-offwhite">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-3">
            {offers.map((o, i) => (
              <li key={o.title} className="flex flex-col rounded-lg bg-warm p-6 sm:p-8">
                <p className="eyebrow">Offer 0{i + 1}</p>
                <h2 className="mt-3 text-2xl">{o.title}</h2>
                <p className="mt-2 flex-1 text-[0.95rem] text-grey-600">{o.detail}</p>
                {o.placeholder && <p className="mt-4 text-xs text-grey-600"><strong className="text-ink-900">Placeholder:</strong> {o.terms}</p>}
                <Button href={links.book} className="mt-6 self-start">Claim offer</Button>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.95rem] text-grey-600">
            To see if you qualify, call {practice.name} at <a className="text-ink-900 underline underline-offset-2" href={practice.phoneHref}>{practice.phone}</a> or schedule a consultation with Dr. Salar Barekatain or associates.
          </p>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
