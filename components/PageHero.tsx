import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/schema";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, text, crumbs, children }: { eyebrow?: string; title: string; text?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs crumbs={crumbs} light />
        {eyebrow && <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-leaf-100">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl text-white sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-white/80">{text}</p>}
        {children}
      </div>
    </section>
  );
}
