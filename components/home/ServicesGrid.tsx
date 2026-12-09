import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";
import { featuredServices, servicePath, getCategory } from "@/lib/data";

/** Image-led service cards: photo, eyebrow, name, "+" — the reference builds' technology grid. */
export function ServicesGrid() {
  return (
    <section className="section bg-warm" id="services" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading id="services-title" title="Dentistry for every stage of your smile" text="Preventive, restorative, cosmetic and emergency care under one roof, so fewer referrals and smoother visits." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((s) => {
            const cat = s.category ? getCategory(s.category) : null;
            return (
              <li key={s.slug}>
                <Link href={servicePath(s)} className="group block overflow-hidden rounded-lg bg-offwhite transition hover:shadow-card">
                  {s.image && (
                    <Image src={s.image} alt="" width={540} height={300} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
                  )}
                  <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <div>
                      <p className="eyebrow">{cat ? cat.shortName : "Clear aligners"}</p>
                      <h3 className="mt-1 text-lg">{s.name}</h3>
                    </div>
                    <Plus className="h-4 w-4 shrink-0 text-grey-600 transition group-hover:rotate-90" aria-hidden="true" />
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
