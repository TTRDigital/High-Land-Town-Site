import { BadgePercent, AlertTriangle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { featuredOffer, practice } from "@/lib/data";
import { links } from "@/lib/site";

export function Offer() {
  return (
    <Section tone="sand" id="offer" ariaLabelledBy="offer-title" className="py-12 sm:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-leaf-700">
            <BadgePercent className="h-4 w-4" aria-hidden="true" /> New patient offer
          </p>
          <h2 id="offer-title" className="mt-2 text-3xl sm:text-4xl">{featuredOffer.title}: {featuredOffer.detail}</h2>
          <p className="mt-3 max-w-2xl text-ink-700">
            Start with a comprehensive exam and digital X-rays, a clear explanation of what we find and a personalized plan. No pressure, no surprises.
          </p>
          {featuredOffer.placeholder && (
            <p className="mt-4 inline-flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span><strong>Placeholder:</strong> {featuredOffer.terms}</span>
            </p>
          )}
        </div>
        <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
          <Button href={links.book} size="lg">Claim this offer</Button>
          <Button href={practice.phoneHref} variant="outline" size="lg">Call {practice.phone}</Button>
        </div>
      </div>
    </Section>
  );
}
