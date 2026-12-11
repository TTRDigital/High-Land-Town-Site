import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Plus, Check, ArrowRight } from "lucide-react";
import { FaqList } from "@/components/Faq";
import { leadDentist } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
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
  // One representative question per treatment in the hub, so the hub answers real questions instead of only linking out.
  const faqs = list.map((s) => s.faqs[0]).filter(Boolean);
  const why = [
    { title: "One team, every treatment", text: `General dentists and an endodontist work side by side, so your ${c.shortName.toLowerCase()} care stays in one office with people who know your history.` },
    { title: "Planned on a 3D image", text: "CBCT imaging and 3D digital impressions replace guesswork and messy trays, so plans are precise and visits are shorter." },
    { title: "Explained before it starts", text: "You see what we see, hear every option in plain language and get a written estimate before any treatment." },
    { title: "On Eastern Avenue", text: `${practice.address.street} in Highlandtown, open Monday to Thursday 9 a.m. to 6 p.m. and Friday 9 a.m. to 5 p.m., with care in English and Spanish.` },
  ];
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: c.name, path: categoryPath(c) }];
  return (
    <>
      <PageHero eyebrow={c.shortName} title={`${c.name} in Baltimore, MD`} text={c.tagline} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={links.book} className="btn-primary">Schedule Appointment</Link>
          <a href={practice.phoneHref} className="btn-secondary">Call {practice.phone}</a>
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
      <section className="section bg-offwhite" aria-labelledby="why-title">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">Why Highlandtown</p>
            <h2 id="why-title" className="text-[1.75rem] sm:text-[2.25rem]">Why patients choose us for {c.shortName.toLowerCase()} care</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <li key={w.title} className="rounded-lg bg-warm p-6">
                <Check className="h-5 w-5 text-lime-700" aria-hidden="true" />
                <h3 className="mt-4 text-lg">{w.title}</h3>
                <p className="mt-2 text-[0.95rem] text-grey-600">{w.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-[0.95rem] text-grey-600">
            Every plan is reviewed by Dr. {leadDentist.name}, {leadDentist.credentials}, and the treating dentist, and you can read about the team on our <Link href="/about-us/" className="text-slate-700 underline underline-offset-2 hover:text-slate-900">About page</Link>.
          </p>
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="section bg-warm" aria-labelledby="hub-faq-title">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-3">FAQ</p>
              <h2 id="hub-faq-title" className="text-[1.75rem] sm:text-[2.25rem]">{c.shortName} questions we hear most</h2>
              <p className="mt-4 text-[0.95rem] text-grey-600">Each answer links to the full page for that treatment, with options, candidacy, aftercare, cost and more questions.</p>
              <Link href="/patient-resources/financial-options/" className="link-underline mt-6 text-ink-900 hover:text-slate-700">Insurance and financing <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
            <div className="lg:col-span-7">
              <FaqList faqs={faqs.map((f, i) => ({ q: f.q, a: `${f.a} Read more on the ${list[i].name} page.` }))} />
            </div>
          </div>
        </section>
      )}
      <FinalCta title={`Ready to talk about ${c.shortName.toLowerCase()} care?`} />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
    </>
  );
}
