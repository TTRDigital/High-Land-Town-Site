import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FaqList } from "@/components/Faq";
import { homepageFaqs } from "@/lib/data";

export function FaqSection() {
  return (
    <Section id="faq" ariaLabelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading align="left" eyebrow="FAQ" id="faq-title" title="Questions before you book?" text="Answers about insurance, first visits, emergencies and comfort. Don't see yours? Call or send a message and we'll respond quickly." />
          <Image src="/images/office/faq_photo.webp" alt="Highlandtown Dental Group team members" width={558} height={633} sizes="(min-width: 1024px) 400px, 100vw" className="hidden aspect-[4/3] w-full rounded-2xl object-cover shadow-card lg:block" />
        </div>
        <div className="lg:col-span-7"><FaqList faqs={homepageFaqs} /></div>
      </div>
    </Section>
  );
}
