import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

/** Quiet, centered closing CTA for inner pages (the footer band carries the dark version). */
export function FinalCta({ title = "Ready for a healthier, more confident smile?", text = "Book online or call our Baltimore office. New patients are always welcome." }: { title?: string; text?: string }) {
  return (
    <section className="bg-warm py-16 sm:py-24" aria-labelledby="final-cta-title">
      <div className="container-x max-w-3xl text-center">
        <h2 id="final-cta-title" className="text-[1.75rem] sm:text-[2.25rem]">{title}</h2>
        <p className="lead mx-auto mt-3 max-w-xl">{text}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={links.book} className="btn-primary">Schedule a Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <a href={practice.phoneHref} className="btn-secondary">Call {practice.phone}</a>
        </div>
      </div>
    </section>
  );
}
