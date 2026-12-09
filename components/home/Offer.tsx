import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredOffer, practice } from "@/lib/data";
import { links } from "@/lib/site";

/** Slim new-patient offer band. */
export function Offer() {
  return (
    <section className="bg-offwhite" id="offer" aria-labelledby="offer-title">
      <div className="container-x">
        <div className="grid gap-6 border-y border-grey-300/70 py-10 lg:grid-cols-12 lg:items-center lg:py-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-2">New patient offer</p>
            <h2 id="offer-title" className="text-2xl sm:text-3xl">{featuredOffer.title}: <em className="not-italic text-slate-700">{featuredOffer.detail}</em></h2>
            <p className="mt-3 max-w-2xl text-[0.95rem] text-grey-600">
              A comprehensive exam and digital X-rays, a clear explanation of what we find, and a personalized plan. No pressure, no surprises.
            </p>
            {featuredOffer.placeholder && (
              <p className="mt-3 text-xs text-grey-600"><strong className="text-ink-900">Placeholder:</strong> {featuredOffer.terms}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link href={links.book} className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-slate-900">Claim this offer <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a href={practice.phoneHref} className="inline-flex items-center rounded-full border border-ink-900/50 px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-warm">Call {practice.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
