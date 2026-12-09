import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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

/** Lower-cases a service name for mid-sentence use but keeps acronyms (TMJ, CBCT, 3D) and brand names (iTero®, Invisalign®). */
const casual = (name: string) => name.split(" ").map((w) => (/^[A-Z0-9]{2,}$/.test(w) || /®/.test(w) || /^[a-z]+[A-Z]/.test(w) ? w : w.toLowerCase())).join(" ");

export function ServiceTemplate({ service: s }: { service: Service }) {
  const crumbs = serviceCrumbs(s);
  const related = (s.related ?? []).map(getService).filter(Boolean) as Service[];
  const review = reviews.find((r) => r.service === s.slug);
  const cat = s.category ? getCategory(s.category) : null;
  const aside = cat?.image ? { src: cat.image, alt: cat.imageAlt ?? "", w: cat.imageWidth ?? 1200, h: cat.imageHeight ?? 900 } : null;
  return (
    <>
      <PageHero eyebrow={s.name} title={s.h1} text={s.tagline} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={links.book} className="inline-flex items-center justify-center rounded-full bg-slate-800 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-slate-900">Schedule Appointment</Link>
          <a href={practice.phoneHref} className="inline-flex items-center justify-center rounded-full border border-ink-900/50 px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-white/60">Call {practice.phone}</a>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-lg text-ink-800 sm:text-xl">{s.intro}</p>
            <h2 className="mt-12 text-2xl sm:text-3xl">When would I need {s.name}?</h2>
            <p className="mt-4 text-[0.95rem] text-grey-600 sm:text-base">{s.whenNeeded}</p>
          </div>
          <aside className="lg:col-span-5">
            {aside && <Image src={aside.src} alt={aside.alt} width={aside.w} height={aside.h} sizes="(min-width: 1024px) 460px, 100vw" className="aspect-[16/10] w-full rounded-lg object-cover object-[50%_20%]" />}
            <div className={`rounded-lg bg-warm p-6 ${aside ? "mt-6" : ""}`}>
              <p className="eyebrow mb-4">Why patients choose us</p>
              <ul className="space-y-4">
                {s.benefits.map((b) => (
                  <li key={b.title} className="flex gap-3 text-[0.95rem]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-sage-700" aria-hidden="true" />
                    <span><span className="text-ink-900">{b.title}.</span> <span className="text-grey-600">{b.text}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Steps */}
      <section className="section bg-warm">
        <div className="container-x">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="eyebrow mb-3">What to expect</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">Your treatment, step by step</h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg bg-grey-300/70 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.title} className="bg-warm p-6 lg:p-7">
                <p className="eyebrow">Step {i + 1}</p>
                <h3 className="mt-3 text-lg">{st.title}</h3>
                <p className="mt-2 text-[0.95rem] text-grey-600">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + aside */}
      <section className="section bg-offwhite">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="mb-8 text-[1.75rem] sm:text-[2.25rem]">{s.name} questions</h2>
            <FaqList faqs={s.faqs} />
          </div>
          <div className="lg:col-span-5">
            {review && (
              <>
                <p className="eyebrow mb-4">Patient review</p>
                <ul><TestimonialCard r={review} /></ul>
              </>
            )}
            {related.length > 0 && (
              <div className={review ? "mt-10" : ""}>
                <p className="eyebrow mb-4">Related services</p>
                <ul className="divide-y divide-grey-300/80 border-y border-grey-300/80">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={servicePath(r)} className="flex items-center justify-between py-3.5 text-[0.95rem] text-ink-900 hover:text-slate-700">
                        {r.name} <ArrowRight className="h-4 w-4 text-grey-600" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <FinalCta title={`Ready to talk about ${casual(s.name)}?`} text={`Schedule a consultation at our Baltimore office or call ${practice.phone}. We'll explain your options and costs before any treatment.`} />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(s.faqs), serviceSchema({ name: s.name, description: s.metaDescription, path: servicePath(s) })]} />
    </>
  );
}
