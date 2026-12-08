import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Languages, Cpu, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { practice, team } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "About Our Dental Practice in Baltimore, MD",
  description: `Get to know the dentists and team at ${practice.name} on Eastern Avenue in Baltimore, MD. Gentle, personalized care for all ages. Call 410-327-5488.`,
  path: "/about-us/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us/" }];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="About our dental practice in Baltimore, MD" text="Gentle, personalized dental care for all ages, rooted in the Highlandtown community." crumbs={crumbs} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl">Your neighborhood dentist on Eastern Avenue</h2>
            <p className="mt-4 text-ink-700">
              {practice.name} is proud to provide comprehensive dentistry in Baltimore, Maryland, and the surrounding areas, including {practice.serviceAreas.join(", ")}. Our friendly team makes visits easy with honest guidance, gentle techniques and modern technology.
            </p>
            <p className="mt-4 text-ink-700">
              From checkups and cleanings to cosmetic treatments, implants and emergencies, we deliver personalized care for every age. Expect clear options, upfront pricing and convenient scheduling.
            </p>
            <div className="mt-6"><Button href="/contact-us/" variant="secondary">Plan your first visit</Button></div>
          </div>
          <div className="lg:col-span-6">
            <Image src="/images/office/storefront.webp" alt={`${practice.name} office exterior on Eastern Avenue`} width={771} height={746} sizes="(min-width: 1024px) 520px, 100vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
          </div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Heart, title: "Comfort first", text: "Gentle techniques and a calm environment, with your comfort checked often." },
            { Icon: Languages, title: "Se habla Español", text: "Patient forms and care available in English and Spanish." },
            { Icon: Cpu, title: "Modern technology", text: "Digital X-rays, CBCT imaging, iTero® scanning and paperless charting." },
            { Icon: MapPin, title: "Local and convenient", text: "Minutes from Canton, Fells Point, Greektown and Dundalk." },
          ].map(({ Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-mist p-6">
              <Icon className="h-6 w-6 text-leaf-600" aria-hidden="true" />
              <h3 className="mt-3 text-lg">{title}</h3>
              <p className="mt-1 text-sm text-ink-500">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" id="team">
        <SectionHeading eyebrow="Our doctors" title="Meet the team" text="Three general dentists and an endodontist, all under one roof." />
        <ul className="grid gap-6 md:grid-cols-2">
          {team.map((d) => (
            <li key={d.slug} className="flex gap-5 rounded-2xl bg-white p-6 shadow-card">
              <Image src={d.photo} alt={`Dr. ${d.name}`} width={476} height={574} sizes="160px" className="h-40 w-32 shrink-0 rounded-xl object-cover object-top" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-leaf-600">{d.role}</p>
                <h3 className="mt-1 text-2xl">Dr. {d.name}{d.credentials ? `, ${d.credentials}` : ""}</h3>
                <p className="mt-2 text-sm text-ink-700">{d.bio}</p>
                {d.bioIsPlaceholder && <p className="mt-2 text-xs text-amber-800">Placeholder: full bio to be supplied by the practice.</p>}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading align="left" eyebrow="Your first visit" title="What to expect" />
            <p className="text-ink-700">
              Your first appointment includes a conversation about goals and health history, digital X-rays as needed and a thorough exam. We share photos and explain findings in simple terms. If time allows, a cleaning may be completed. You&apos;ll leave with a personalized plan, timeline and clear next steps.
            </p>
            <p className="mt-4 text-ink-700">
              Before you arrive, complete forms online to save time at check-in. Our team reviews benefits in advance and discusses costs openly. We welcome questions and second opinions.
            </p>
            <div className="mt-6"><Button href="/patient-resources/patient-forms/" variant="outline">New patient forms</Button></div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <Image src="/images/office/firstvisit_photo1.webp" alt="A Highlandtown Dental Group dentist with a patient" width={522} height={672} sizes="(min-width: 1024px) 320px, 50vw" className="row-span-2 h-full w-full rounded-2xl object-cover shadow-card" />
            <Image src="/images/office/firstvisit_photo2.webp" alt="Hygienist at work" width={303} height={401} sizes="(min-width: 1024px) 300px, 50vw" className="h-full w-full rounded-2xl object-cover shadow-card" />
            <Image src="/images/office/firstvisit_photo3.webp" alt="Team member reviewing a treatment plan" width={303} height={236} sizes="(min-width: 1024px) 300px, 50vw" className="h-full w-full rounded-2xl object-cover shadow-card" />
          </div>
        </div>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
