import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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
      <section className="section bg-offwhite">
        <div className="container-x space-y-16 lg:space-y-24">
          {categories.map((c) => (
            <div key={c.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                {c.image && <Image src={c.image} alt="" width={540} height={360} sizes="(min-width: 1024px) 380px, 100vw" className="mb-5 aspect-[4/3] w-full rounded-lg object-cover" />}
                <p className="eyebrow mb-2">{c.shortName}</p>
                <h2 className="text-2xl sm:text-3xl"><Link href={categoryPath(c)} className="hover:text-slate-700">{c.name}</Link></h2>
                <p className="mt-3 text-[0.95rem] text-grey-600">{c.tagline}</p>
                <Link href={categoryPath(c)} className="link-underline mt-5 text-ink-900 hover:text-slate-700">Overview <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
              </div>
              <ul className="divide-y divide-grey-300/80 border-y border-grey-300/80 self-start lg:col-span-8">
                {servicesInCategory(c.slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(s)} className="group flex items-center justify-between gap-6 py-4 hover:text-slate-700">
                      <span>
                        <span className="block text-lg text-ink-900 group-hover:text-slate-700">{s.name}</span>
                        <span className="block text-sm text-grey-600">{s.tagline}</span>
                      </span>
                      <Plus className="h-4 w-4 shrink-0 text-grey-600 transition group-hover:rotate-90" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {standalone.map((s) => (
            <div key={s.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                {s.image && <Image src={s.image} alt="" width={540} height={300} sizes="(min-width: 1024px) 380px, 100vw" className="mb-5 aspect-[4/3] w-full rounded-lg object-cover" />}
                <p className="eyebrow mb-2">Clear aligners</p>
                <h2 className="text-2xl sm:text-3xl"><Link href={servicePath(s)} className="hover:text-slate-700">{s.name}</Link></h2>
                <p className="mt-3 text-[0.95rem] text-grey-600">{s.tagline}</p>
              </div>
              <div className="self-start lg:col-span-8">
                <p className="text-[0.95rem] text-grey-600 sm:text-base">{s.intro}</p>
                <Link href={servicePath(s)} className="link-underline mt-5 text-ink-900 hover:text-slate-700">Learn about {s.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
