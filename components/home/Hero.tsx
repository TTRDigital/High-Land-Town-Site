import Image from "next/image";
import { Phone, Star, Languages, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-leaf-100">
            Dentists in Baltimore, MD
          </p>
          <h1 id="hero-title" className="text-4xl text-white sm:text-5xl lg:text-[3.6rem]">
            Comfort. Clarity.<br />
            <span className="text-leaf-500">Lasting Results.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Welcome to {practice.name}, your neighborhood dentist on Eastern Avenue. From checkups and cleanings to implants, Invisalign® and same-day emergencies, our friendly team makes visits easy with honest guidance, gentle techniques and modern technology.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={links.book} size="lg">Book Now</Button>
            <Button href={practice.phoneHref} variant="white" size="lg">
              <Phone className="h-4 w-4 text-leaf-600" aria-hidden="true" /> {practice.phone}
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
            <li className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-star text-star" aria-hidden="true" />
              <span><strong className="text-white">{practice.rating.value}</strong> rating · {practice.rating.count}+ reviews</span>
            </li>
            <li className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-leaf-500" aria-hidden="true" /> Same-day emergency care</li>
            <li className="inline-flex items-center gap-2"><Languages className="h-4 w-4 text-leaf-500" aria-hidden="true" /> Se habla Español</li>
          </ul>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-white/15">
              <picture>
                <source media="(max-width: 640px)" srcSet="/images/office/storefront-560.webp" />
                <Image
                  src="/images/office/storefront.webp"
                  alt={`${practice.name} office on Eastern Avenue in Baltimore`}
                  width={771}
                  height={746}
                  priority
                  className="aspect-[4/3] w-full object-cover"
                />
              </picture>
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 text-navy-900 shadow-lift sm:left-6">
              <p className="text-xs font-bold uppercase tracking-wider text-leaf-600">Now accepting new patients</p>
              <p className="mt-0.5 text-sm font-semibold">Mon–Thu 9–6 · Fri 9–5</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
