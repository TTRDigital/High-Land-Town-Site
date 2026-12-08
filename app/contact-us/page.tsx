import type { Metadata } from "next";
import { Phone, MapPin, Clock, Car } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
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
      <PageHero eyebrow="Contact" title="Contact your dentist in Baltimore, Maryland" text="Call, request an appointment online or stop by our Eastern Avenue office." crumbs={crumbs} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-mist p-6">
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                  <div><p className="text-sm font-bold uppercase tracking-wider text-ink-500">Phone</p><a href={practice.phoneHref} className="text-2xl font-bold text-navy-900 hover:underline">{practice.phone}</a></div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-ink-500">Address</p>
                    <p className="font-semibold text-navy-900">{practice.address.street}<br />{practice.address.city}, {practice.address.regionShort} {practice.address.postalCode}</p>
                    <a href={links.directions} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-harbor-700 underline underline-offset-2"><Car className="h-4 w-4" aria-hidden="true" /> Get directions</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                  <div><p className="mb-1 text-sm font-bold uppercase tracking-wider text-ink-500">Hours</p><HoursTable /></div>
                </li>
              </ul>
            </div>
            <MapEmbed />
            <p className="text-sm text-ink-500">
              Serving Baltimore and the surrounding areas, including {practice.serviceAreas.join(", ")}, Maryland. Se habla Español.
            </p>
          </div>
          <div className="lg:col-span-7"><GhlFormPlaceholder /></div>
        </div>
      </Section>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
