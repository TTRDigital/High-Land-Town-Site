import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { TestimonialCard } from "@/components/Testimonials";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, type Crumb } from "@/lib/schema";
import { getCategory, getService, servicePath, categoryPath, reviews, practice, type Service } from "@/lib/data";
import { links } from "@/lib/site";

export function serviceCrumbs(s: Service): Crumb[] {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }];
  if (s.category) {
    const c = getCategory(s.category)!;
    crumbs.push({ name: c.name, path: categoryPath(c) });
  }
  crumbs.push({ name: s.name, path: servicePath(s) });
  return crumbs;
}

export function ServiceTemplate({ service: s }: { service: Service }) {
  const crumbs = serviceCrumbs(s);
  const related = (s.related ?? []).map(getService).filter(Boolean) as Service[];
  const review = reviews.find((r) => r.service === s.slug);
  return (
    <>
      <PageHero eyebrow={s.name} title={s.h1} text={s.tagline} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={links.book} size="lg">Book Now</Button>
          <Button href={practice.phoneHref} variant="white" size="lg"><Phone className="h-4 w-4 text-leaf-600" aria-hidden="true" /> {practice.phone}</Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg text-ink-700">{s.intro}</p>
            <h2 className="mt-10 text-2xl sm:text-3xl">When would I need {s.name.replace("®", "®")}?</h2>
            <p className="mt-3 text-ink-700">{s.whenNeeded}</p>
          </div>
          <aside className="lg:col-span-5">
            {s.image && <Image src={s.image} alt="" width={540} height={300} sizes="(min-width: 1024px) 420px, 100vw" className="mb-5 aspect-[9/5] w-full rounded-2xl object-cover shadow-card" />}
            <div className="rounded-2xl bg-mist p-6">
              <h2 className="text-xl">Why patients choose us</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                {s.benefits.map((b) => (
                  <li key={b.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" aria-hidden="true" />
                    <span><strong className="text-navy-900">{b.title}.</strong> {b.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="What to expect" title="Your treatment, step by step" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.steps.map((st, i) => (
            <li key={st.title} className="rounded-2xl bg-white p-6 shadow-card">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 font-display text-lg text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 text-lg">{st.title}</h3>
              <p className="mt-1.5 text-sm text-ink-500">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading align="left" eyebrow="FAQ" title={`${s.name} questions`} />
            <FaqList faqs={s.faqs} />
          </div>
          <div className="lg:col-span-5">
            {review && (
              <>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-leaf-600">Patient review</p>
                <ul><TestimonialCard r={review} /></ul>
              </>
            )}
            {related.length > 0 && (
              <div className={review ? "mt-8" : ""}>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-leaf-600">Related services</p>
                <ul className="divide-y divide-line rounded-2xl border border-line">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={servicePath(r)} className="flex items-center justify-between px-4 py-3 font-semibold text-navy-900 hover:bg-mist">
                        {r.name} <ArrowRight className="h-4 w-4 text-harbor-700" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      <FinalCta title={`Ready to talk about ${s.name.toLowerCase()}?`} text={`Schedule a consultation at our Baltimore office or call ${practice.phone}. We'll explain your options and costs before any treatment.`} />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(s.faqs), serviceSchema({ name: s.name, description: s.metaDescription, path: servicePath(s) })]} />
    </>
  );
}
