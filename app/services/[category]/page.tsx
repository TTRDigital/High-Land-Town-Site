import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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
  if (c) return pageMetadata({ title: `${c.name} Baltimore, MD`, description: c.metaDescription, path: categoryPath(c), image: c.image });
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
          <Link href={links.book} className="inline-flex items-center justify-center rounded-full bg-slate-800 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-slate-900">Schedule Appointment</Link>
          <a href={practice.phoneHref} className="inline-flex items-center justify-center rounded-full border border-ink-900/50 px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-white/60">Call {practice.phone}</a>
        </div>
      </PageHero>
      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-lg text-ink-800 sm:text-xl">{c.intro}</p>
            <p className="mt-5 text-[0.95rem] text-grey-600 sm:text-base">
              Dr. Salar Barekatain and associates will assess your oral health, understand your goals and discuss suitable options. Expect precision, attention to detail and a plan that respects your budget and schedule.
            </p>
          </div>
          <div className="lg:col-span-5">
            {c.image && <Image src={c.image} alt={c.imageAlt ?? ""} width={c.imageWidth ?? 1200} height={c.imageHeight ?? 900} sizes="(min-width: 1024px) 460px, 100vw" className="aspect-[4/3] w-full rounded-lg object-cover" />}
          </div>
        </div>
      </section>
      <section className="section bg-warm">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">{c.shortName}</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">{c.name} services</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s)} className="group flex h-full items-start justify-between gap-4 rounded-lg bg-offwhite p-6 transition hover:shadow-card">
                  <span>
                    <h3 className="text-lg">{s.name}</h3>
                    <p className="mt-1.5 text-sm text-grey-600">{s.tagline}</p>
                  </span>
                  <Plus className="mt-1 h-4 w-4 shrink-0 text-grey-600 transition group-hover:rotate-90" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
