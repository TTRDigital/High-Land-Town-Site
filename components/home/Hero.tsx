import Image from "next/image";
import Link from "next/link";
import { Stars } from "@/components/ui/Stars";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

/** Full-bleed photographic hero with a dark overlay, after the reference builds. */
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-slate-900 lg:flex lg:min-h-[640px] lg:items-end" aria-labelledby="hero-title">
      {/* Photo */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        {/* Mobile file is the <img> src so Next's preload hits the file phones actually paint (LCP). */}
        <picture>
          <source media="(min-width: 1024px)" srcSet="/images/office/banner-smiles.webp" width={1920} height={568} />
          <source media="(min-width: 641px)" srcSet="/images/office/storefront.webp" width={771} height={746} />
          <Image
            src="/images/office/storefront-560.webp"
            alt={`${practice.name} on Eastern Avenue in Baltimore`}
            width={560}
            height={542}
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-[60%_30%]"
          />
        </picture>
        <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-900/85 via-slate-900/45 to-slate-900/10 lg:block" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-slate-900/60 to-transparent lg:block" aria-hidden="true" />
      </div>

      {/* Copy */}
      <div className="container-x relative pb-10 pt-8 lg:pb-20 lg:pt-40">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur">
            <Stars count={5} label={`${practice.rating.value} out of 5 stars`} />
            {practice.rating.value} · {practice.rating.count}+ Google reviews
          </p>
          <h1 id="hero-title" className="mt-5 text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            The Art of<br />
            Beautiful, Healthy Smiles<span className="text-sage-300">.</span>
          </h1>
          <p className="lead mt-5 max-w-md">
            Checkups, Invisalign®, implants and same-day emergency care for the whole family, in a modern, comfortable office on Eastern Avenue in Highlandtown.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={links.book} className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-white/10">Schedule Appointment</Link>
            <a href={practice.phoneHref} className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-offwhite">Call {practice.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
