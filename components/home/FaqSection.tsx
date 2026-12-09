import { FaqList } from "@/components/Faq";
import { practice } from "@/lib/data";
import { homepageFaqs } from "@/lib/data";

export function FaqSection() {
  return (
    <section className="section bg-offwhite" id="faq" aria-labelledby="faq-title">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-3">FAQ</p>
          <h2 id="faq-title" className="text-[1.75rem] sm:text-[2.25rem]">Questions before you book?</h2>
          <p className="lead mt-4">Insurance, first visits, emergencies and comfort. Don&apos;t see yours? Call <a href={practice.phoneHref} className="underline underline-offset-2 hover:text-ink-900">{practice.phone}</a>.</p>
        </div>
        <div className="lg:col-span-8"><FaqList faqs={homepageFaqs} /></div>
      </div>
    </section>
  );
}
