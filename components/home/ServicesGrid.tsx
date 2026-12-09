import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";
import { featuredServices, servicePath, getCategory } from "@/lib/data";

/** Six featured services as quiet typographic cards (the practice has no real photos per treatment, so none are faked). */
export function ServicesGrid() {
  return (
    <section className="section bg-warm" id="services" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading id="services-title" title="Dentistry for every stage of your smile" text="Preventive, restorative, cosmetic and emergency care under one roof, so fewer referrals and smoother visits." />
        <ul className="grid gap-px overflow-hidden rounded-lg bg-grey-300/70 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((s, i) => {
            const cat = s.category ? getCategory(s.category) : null;
            return (
              <li key={s.slug} className="bg-offwhite">
                <Link href={servicePath(s)} className="group flex h-full flex-col justify-between gap-8 p-6 transition hover:bg-white lg:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow">0{i + 1} · {cat ? cat.shortName : "Clear aligners"}</p>
                    <Plus className="mt-0.5 h-4 w-4 shrink-0 text-grey-600 transition group-hover:rotate-90" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl">{s.name}</h3>
                    <p className="mt-2 text-[0.95rem] text-grey-600">{s.tagline}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/services/" className="link-underline text-ink-900 hover:text-slate-700">Explore all our services <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
