import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/schema";
import type { ReactNode } from "react";

type Photo = "skyline" | "rowhouses" | "smiles" | "garden";

/** Inner-page hero: a full-bleed Baltimore photo under a slate wash, short light heading. */
export function PageHero({ eyebrow, title, text, crumbs, children, photo = "skyline" }: { eyebrow?: string; title: string; text?: string; crumbs: Crumb[]; children?: ReactNode; photo?: Photo }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-slate-900">
      <picture className="absolute inset-0 -z-10">
        <source media="(max-width: 768px)" srcSet={`/images/office/banner-${photo}-960.webp`} />
        <Image src={`/images/office/banner-${photo}.webp`} alt="" width={1920} height={568} priority sizes="100vw" className="h-full w-full object-cover object-center" />
      </picture>
      <div className="absolute inset-0 -z-10 bg-slate-900/70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-900/70 to-transparent" aria-hidden="true" />
      <div className="container-x relative py-14 sm:py-20 lg:py-24">
        <Breadcrumbs crumbs={crumbs} light />
        {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[2rem] sm:text-5xl">{title}</h1>
        {text && <p className="lead mt-4 max-w-2xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}
