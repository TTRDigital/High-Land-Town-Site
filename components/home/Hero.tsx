import Image from "next/image";
import Link from "next/link";
import { Stars } from "@/components/ui/Stars";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

/**
 * Full-bleed hero on the practice's own storefront (Real-ESRGAN 4x from the live site's 771px original, served at
 * 1000 px for phones, and 1600 / 2400 px chosen by the browser from a srcset by viewport width and pixel density). The <img> src is the phone file so Next's preload hits the file phones paint first (LCP).
 */
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-slate-900 lg:flex lg:min-h-[680px] lg:items-end" aria-labelledby="hero-title">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        <picture>
          <source media="(min-width: 641px)" srcSet="/images/office/storefront-1600.webp 1600w, /images/office/storefront-2400.webp 2400w" sizes="100vw" width={1600} height={1548} />
          <Image
            src="/images/office/storefront-1000.webp"
            alt={`${practice.name} on Eastern Avenue in Baltimore`}
            width={1000}
            height={968}
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-[50%_22%]"
          />
        </picture>
        <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-900/85 via-slate-900/40 to-slate-900/5 lg:block" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-slate-900/70 via-transparent to-transparent lg:block" aria-hidden="true" />
      </div>

      <div className="container-x relative pb-10 pt-8 lg:pb-20 lg:pt-44">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-900/40 px-3 py-1 text-xs text-white/90">
            <Stars count={5} label={`${practice.rating.value} out of 5 stars`} />
            {practice.rating.value} · {practice.rating.count}+ Google reviews
          </p>
          <h1 id="hero-title" className="mt-5 text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            The Art of{" "}<br />
            Beautiful, Healthy Smiles<span className="text-sage-300">.</span>
          </h1>
          <p className="lead mt-5 max-w-md">
            Checkups, Invisalign®, implants and same-day emergency care for the whole family, in a modern, comfortable office on Eastern Avenue in Highlandtown.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={links.book} className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-white/10">Schedule Appointment</Link>
            <a href={practice.phoneHref} className="hidden items-center justify-center rounded-full bg-white px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-offwhite sm:inline-flex">Call {practice.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
