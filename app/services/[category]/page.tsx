import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/FinalCta";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { categories, services, getCategory, getService, servicesInCategory, servicePath, categoryPath, practice } from "@/lib/data";
import { links } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...categories.map((c) => ({ category: c.slug })),
    ...services.filter((s) => s.category === null).map((s) => ({ category: s.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (c) return pageMetadata({ title: `${c.name} in Baltimore, MD`, description: c.intro, path: categoryPath(c), image: c.image });
  const s = getService(category);
  if (s && s.category === null) return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: servicePath(s), image: s.image });
  return {};
}

export default async function CategoryPage({ params }: PageProps<"/services/[category]">) {
  const { category } = await params;
  const standalone = getService(category);
  if (standalone && standalone.category === null) return <ServiceTemplate service={standalone} />;

  const c = getCategory(category);
  if (!c) notFound();
  const list = servicesInCategory(c.slug);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: c.name, path: categoryPath(c) }];
  return (
    <>
      <PageHero eyebrow={c.shortName} title={`${c.name} in Baltimore, MD`} text={c.tagline} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={links.book} size="lg">Book Now</Button>
          <Button href={practice.phoneHref} variant="white" size="lg"><Phone className="h-4 w-4 text-leaf-600" aria-hidden="true" /> {practice.phone}</Button>
        </div>
      </PageHero>
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg text-ink-700">{c.intro}</p>
            <p className="mt-4 text-ink-700">
              Dr. Salar Barekatain and associates will assess your oral health, understand your goals and discuss suitable options. Expect precision, attention to detail and a plan that respects your budget and schedule.
            </p>
          </div>
          <div className="lg:col-span-5">
            {c.image && <Image src={c.image} alt="" width={540} height={360} sizes="(min-width: 1024px) 420px, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />}
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow={c.shortName} title={`${c.name} services`} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.slug}>
              <Link href={servicePath(s)} className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                <h3 className="text-xl">{s.name}</h3>
                <p className="mt-1.5 flex-1 text-sm text-ink-500">{s.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700 group-hover:underline">Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
