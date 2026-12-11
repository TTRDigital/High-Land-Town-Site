import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight, Phone, Clock, Languages } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { TestimonialCard } from "@/components/Testimonials";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, type Crumb } from "@/lib/schema";
import { getCategory, getService, servicePath, categoryPath, reviews, practice, hoursSummary, type Service } from "@/lib/data";
import { getServiceDetail } from "@/lib/data/details";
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

const h2 = "text-[1.75rem] sm:text-[2.25rem]";

export function ServiceTemplate({ service: s }: { service: Service }) {
  const crumbs = serviceCrumbs(s);
  const d = getServiceDetail(s.slug);
  const related = (s.related ?? []).map(getService).filter(Boolean) as Service[];
  const review = reviews.find((r) => r.service === s.slug);
  const cat = s.category ? getCategory(s.category) : null;
  const isTech = cat?.slug === "dental-technology";
  const aside = cat?.image ? { src: cat.image, alt: cat.imageAlt ?? "", w: cat.imageWidth ?? 1200, h: cat.imageHeight ?? 900 } : null;
  const faqs = d?.faqs ?? s.faqs;
  const name = casual(s.name);
  return (
    <>
      <PageHero eyebrow={s.name} title={s.h1} text={s.tagline} crumbs={crumbs}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={links.book} className="btn-primary">Schedule Appointment</Link>
          <a href={practice.phoneHref} className="btn-secondary">Call {practice.phone}</a>
        </div>
      </PageHero>

      {/* Overview: long-form explanation on the left, photo + why-us + practical card on the right */}
      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-lg text-ink-800 sm:text-xl">{s.intro}</p>
            {d && (
              <>
                <h2 className="mt-12 text-2xl sm:text-3xl">{d.overviewTitle ?? `What is ${name}?`}</h2>
                {d.overview.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-4 text-[0.95rem] text-grey-600 sm:text-base">{p}</p>
                ))}
              </>
            )}
            <h2 className="mt-12 text-2xl sm:text-3xl">{isTech ? `When do we use ${name}?` : `When would I need ${name}?`}</h2>
            <p className="mt-4 text-[0.95rem] text-grey-600 sm:text-base">{s.whenNeeded}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {aside && <Image src={aside.src} alt={aside.alt} width={aside.w} height={aside.h} sizes="(min-width: 1024px) 460px, 100vw" className="aspect-[16/10] w-full rounded-lg object-cover object-[50%_20%]" />}
              <div className={`rounded-lg bg-warm p-6 ${aside ? "mt-6" : ""}`}>
                <p className="eyebrow mb-4">Why patients choose us</p>
                <ul className="space-y-4">
                  {s.benefits.map((b) => (
                    <li key={b.title} className="flex gap-3 text-[0.95rem]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" />
                      <span><span className="text-ink-900">{b.title}.</span> <span className="text-grey-600">{b.text}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="mt-6 grid gap-3 text-[0.95rem] text-ink-900 sm:grid-cols-3 lg:grid-cols-1">
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" /><a href={practice.phoneHref} className="hover:text-slate-700">{practice.phone}</a></li>
                <li className="flex items-center gap-3"><Clock className="h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" /><span className="text-grey-600">{hoursSummary}</span></li>
                <li className="flex items-center gap-3"><Languages className="h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" /><span className="text-grey-600">{practice.languages.join(" · ")}</span></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Options / types */}
      {d && (
        <section className="section bg-warm" aria-labelledby="options-title">
          <div className="container-x">
            <div className="mb-10 max-w-2xl sm:mb-14">
              <p className="eyebrow mb-3">{isTech ? "In practice" : "Options"}</p>
              <h2 id="options-title" className={h2}>{d.optionsTitle}</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.options.map((o, i) => (
                <li key={o.title} className="rounded-lg bg-offwhite p-6 lg:p-7">
                  <p className="eyebrow">0{i + 1}</p>
                  <h3 className="mt-3 text-lg">{o.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-grey-600">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Candidacy + before / after */}
      {d && (
        <section className="section bg-offwhite" aria-labelledby="candidates-title">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-3">{isTech ? "When it helps" : "Is it right for you?"}</p>
              <h2 id="candidates-title" className={h2}>{isTech ? `When ${name} makes a difference` : `Who is a good candidate for ${name}?`}</h2>
              <ul className="mt-8 space-y-4">
                {d.candidates.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.95rem] text-ink-800 sm:text-base">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-500/20" aria-hidden="true"><Check className="h-3 w-3 text-lime-700" /></span>
                    {c}
                  </li>
                ))}
              </ul>
              {!isTech && (
                <p className="mt-8 text-sm text-grey-600">The only way to know for certain is an exam. Book a consultation and we will tell you plainly whether {name} is the right choice, or whether another option would serve you better.</p>
              )}
            </div>
            <div className="lg:col-span-6">
              <div className="divide-y divide-grey-300/80 border-y border-grey-300/80">
                {[
                  { title: isTech ? "What to expect" : "Before your appointment", items: d.before, open: true },
                  { title: isTech ? "What happens with the results" : "After your appointment", items: d.after, open: false },
                ].map((g) => (
                  <details key={g.title} className="group" open={g.open}>
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-[1.05rem] text-ink-900 marker:content-none">
                      <span>{g.title}</span>
                      <span className="faq-icon text-grey-600 transition" aria-hidden="true">+</span>
                    </summary>
                    <ul className="space-y-3 pb-6">
                      {g.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[0.95rem] text-grey-600"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500" aria-hidden="true" />{it}</li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Steps */}
      <section className="section bg-warm" aria-labelledby="steps-title">
        <div className="container-x">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="eyebrow mb-3">What to expect</p>
            <h2 id="steps-title" className={h2}>{isTech ? "How it fits into your visit" : "Your treatment, step by step"}</h2>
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

      {/* Cost and insurance */}
      {d && (
        <section className="on-dark bg-slate-900 py-16 sm:py-20" aria-labelledby="cost-title">
          <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3">Cost and insurance</p>
              <h2 id="cost-title" className={h2}>{isTech ? `Is there a charge for ${name}?` : `What ${name} costs`}</h2>
              <p className="lead mt-5">{d.cost}</p>
            </div>
            <div className="flex flex-col justify-end gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-start">
              <Link href="/patient-resources/financial-options/" className="btn-primary">Financial options <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/patient-resources/special-offers/" className="btn-secondary-dark">Current offers</Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQ + aside */}
      <section className="section bg-offwhite" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 id="faq-title" className={`mb-8 ${h2}`}>{s.name} questions</h2>
            <FaqList faqs={faqs} />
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

      <FinalCta title={`Ready to talk about ${name}?`} text={`Schedule a consultation at our Baltimore office or call ${practice.phone}. We'll explain your options and costs before any treatment.`} />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs), serviceSchema({ name: s.name, description: s.metaDescription, path: servicePath(s) })]} />
    </>
  );
}
