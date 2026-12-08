import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { featuredServices, servicePath, services } from "@/lib/data";

export function ServicesGrid() {
  return (
    <Section tone="mist" id="services" ariaLabelledBy="services-title">
      <SectionHeading
        eyebrow="Our services"
        id="services-title"
        title="Comprehensive dentistry under one roof"
        text="Fewer referrals and smoother visits. Preventive, restorative, cosmetic and emergency care delivered with precision and compassion."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredServices.map((s) => (
          <li key={s.slug}>
            <Link href={servicePath(s)} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
              {s.image && (
                <Image src={s.image} alt="" width={540} height={300} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="aspect-[9/5] w-full object-cover" />
              )}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl">{s.name}</h3>
                <p className="mt-1.5 flex-1 text-sm text-ink-500">{s.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700 group-hover:underline">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button href="/services/" variant="outline" size="lg">View all {services.length} services</Button>
      </div>
    </Section>
  );
}
