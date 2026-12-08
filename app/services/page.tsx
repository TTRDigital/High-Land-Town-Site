import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { categories, services, servicesInCategory, servicePath, categoryPath, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Dental Services in Baltimore, MD",
  description: `All ${services.length} dental services at Highlandtown Dental Group: preventive, restorative, cosmetic, Invisalign, emergency care and advanced technology. Call 410-327-5488.`,
  path: "/services/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }];

export default function ServicesPage() {
  const standalone = services.filter((s) => s.category === null);
  return (
    <>
      <PageHero eyebrow="Services" title="Comprehensive dental care in Baltimore, MD" text={`Come to ${practice.name} for all of your oral health needs. Preventive, restorative, cosmetic and emergency care, under one roof.`} crumbs={crumbs} />
      <Section>
        <div className="space-y-12">
          {categories.map((c) => (
            <div key={c.slug} className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                {c.image && <Image src={c.image} alt="" width={540} height={360} sizes="(min-width: 1024px) 340px, 100vw" className="mb-4 aspect-[3/2] w-full rounded-2xl object-cover shadow-card" />}
                <h2 className="text-2xl"><Link href={categoryPath(c)} className="hover:underline">{c.name}</Link></h2>
                <p className="mt-2 text-ink-500">{c.tagline}</p>
                <Link href={categoryPath(c)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700 hover:underline">Overview <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-8">
                {servicesInCategory(c.slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(s)} className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card">
                      <span className="font-display text-lg text-navy-900">{s.name}</span>
                      <span className="mt-1 text-sm text-ink-500">{s.tagline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {standalone.map((s) => (
            <div key={s.slug} className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                {s.image && <Image src={s.image} alt="" width={540} height={300} sizes="(min-width: 1024px) 340px, 100vw" className="mb-4 aspect-[3/2] w-full rounded-2xl object-cover shadow-card" />}
                <h2 className="text-2xl"><Link href={servicePath(s)} className="hover:underline">{s.name}</Link></h2>
                <p className="mt-2 text-ink-500">{s.tagline}</p>
              </div>
              <div className="lg:col-span-8">
                <Link href={servicePath(s)} className="flex flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card">
                  <span className="text-ink-700">{s.intro}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700">Learn about {s.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
