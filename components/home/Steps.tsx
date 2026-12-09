import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

const steps = [
  { title: "1. Book Your Consultation", text: "Every great smile starts with a conversation. We listen to what you want and map out how to get you there." },
  { title: "2. Transform Your Smile", text: "Your treatment is planned on digital imaging and done carefully, so the result looks natural and lasts." },
  { title: "3. Feel the Difference", text: "Our care doesn't end when you leave the chair. Routine visits keep your smile healthy for years." },
];

/** Centered "Smile reimagined" CTA that fades into a three-step photo band. */
export function Steps() {
  return (
    <section className="relative isolate overflow-hidden bg-warm" aria-labelledby="steps-title">
      <div className="container-x pt-16 text-center sm:pt-24">
        <h2 id="steps-title" className="text-[1.75rem] sm:text-[2.25rem]">Smile Reimagined at {practice.name}</h2>
        <p className="lead mx-auto mt-3 max-w-xl">Careful planning and genuine care, so your new smile looks natural and feels right.</p>
        <Link href={links.book} className="mt-7 inline-flex items-center gap-2 rounded-md border border-ink-900/60 px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-white/60">Schedule a Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
      <div className="on-dark relative mt-12 sm:mt-16">
        <picture className="absolute inset-0 -z-10">
          <source media="(max-width: 768px)" srcSet="/images/office/banner-garden-960.webp" />
          <Image src="/images/office/banner-garden.webp" alt="" width={1920} height={568} sizes="100vw" className="h-full w-full object-cover object-[50%_35%]" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-warm via-slate-900/50 to-slate-900/90" aria-hidden="true" />
        <ol className="container-x grid gap-8 pb-16 pt-40 sm:grid-cols-3 sm:gap-6 sm:pb-20 sm:pt-56">
          {steps.map((s, i) => (
            <li key={s.title} className={i === 1 ? "sm:mt-8" : i === 2 ? "sm:mt-16" : ""}>
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-white/80">{s.text}</p>
              {i === 0 && <Link href={links.book} className="link-underline mt-4 text-white hover:text-sage-300">Book online</Link>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
