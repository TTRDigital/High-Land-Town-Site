import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/schema";
import type { ReactNode } from "react";

/** Inner-page hero: a quiet warm band (no stock photography), breadcrumb, eyebrow, light heading, lead. */
export function PageHero({ eyebrow, title, text, crumbs, children }: { eyebrow?: string; title: string; text?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="border-b border-grey-300/70 bg-warm">
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <Breadcrumbs crumbs={crumbs} />
        {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[2rem] sm:text-5xl">{title}</h1>
        {text && <p className="lead mt-4 max-w-2xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}
