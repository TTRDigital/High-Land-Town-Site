import type { Metadata } from "next";
import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MapEmbed } from "@/components/MapEmbed";
import { GhlFormPlaceholder } from "@/components/GhlFormPlaceholder";
import { HoursTable } from "@/components/home/Contact";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, links } from "@/lib/site";
import { practice, fullAddress } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Contact Your Dentist in Baltimore, MD",
  description: `${practice.name}, ${fullAddress}. Call 410-327-5488 or request an appointment online. Open Mon–Thu 9–6, Fri 9–5.`,
  path: "/contact-us/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us/" }];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact your dentist in Baltimore, Maryland" text="Call, request an appointment online or stop by our Eastern Avenue office." crumbs={crumbs} photo="rowhouses" />
      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ul className="space-y-7">
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm" aria-hidden="true"><Phone className="h-4 w-4" /></span>
                <div className="pt-1"><p className="eyebrow">Phone</p><a href={practice.phoneHref} className="mt-1 block text-2xl text-ink-900 hover:underline">{practice.phone}</a></div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm" aria-hidden="true"><MapPin className="h-4 w-4" /></span>
                <div className="pt-1">
                  <p className="eyebrow">Address</p>
                  <p className="mt-1 text-ink-900">{practice.address.street}<br />{practice.address.city}, {practice.address.regionShort} {practice.address.postalCode}</p>
                  <a href={links.directions} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 text-ink-900 hover:text-slate-700"><Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Get directions</a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm" aria-hidden="true"><Clock className="h-4 w-4" /></span>
                <div className="pt-1"><p className="eyebrow mb-2">Hours</p><HoursTable compact={false} /></div>
              </li>
            </ul>
            <p className="mt-8 text-sm text-grey-600">
              Serving Baltimore and the surrounding areas, including {practice.serviceAreas.join(", ")}, Maryland. Se habla Español.
            </p>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <MapEmbed />
            <GhlFormPlaceholder />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
