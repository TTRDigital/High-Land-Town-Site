import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { practice, team } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "About Us | Dentists in Baltimore, MD",
  description: `Get to know the dentists and team at ${practice.name} on Eastern Avenue in Baltimore, MD. Gentle, personalized care for all ages. Call 410-327-5488.`,
  path: "/about-us/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us/" }];

const values = [
  { title: "Comfort first", text: "Gentle techniques and a calm environment, with your comfort checked often." },
  { title: "Se habla Español", text: "Patient forms and care available in English and Spanish." },
  { title: "Modern technology", text: "Digital X-rays, CBCT imaging, iTero® scanning and paperless charting." },
  { title: "Local and convenient", text: "Minutes from Canton, Fells Point, Greektown and Dundalk." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="About our dental practice in Baltimore, MD" text="Gentle, personalized dental care for all ages, rooted in the Highlandtown community." crumbs={crumbs} />

      <section className="section bg-offwhite">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">Our practice</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">Your neighborhood dentist on Eastern Avenue</h2>
            <p className="mt-5 text-[0.95rem] text-grey-600 sm:text-base">
              {practice.name} is proud to provide comprehensive dentistry in Baltimore, Maryland, and the surrounding areas, including {practice.serviceAreas.join(", ")}. Our friendly team makes visits easy with honest guidance, gentle techniques and modern technology.
            </p>
            <p className="mt-4 text-[0.95rem] text-grey-600 sm:text-base">
              From checkups and cleanings to cosmetic treatments, implants and emergencies, we deliver personalized care for every age. Expect clear options, upfront pricing and convenient scheduling.
            </p>
            <div className="mt-7"><Button href="/contact-us/">Plan your first visit</Button></div>
          </div>
          <div className="lg:col-span-6">
            <Image src="/images/office/storefront-1600.webp" alt={`${practice.name} office exterior on Eastern Avenue`} width={1600} height={1548} sizes="(min-width: 1024px) 600px, 100vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
          </div>
        </div>
        <ul className="container-x mt-16 grid gap-8 border-t border-grey-300/70 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title}>
              <p className="eyebrow">0{i + 1}</p>
              <h3 className="mt-3 text-lg">{v.title}</h3>
              <p className="mt-2 text-[0.95rem] text-grey-600">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-warm" id="team">
        <div className="container-x">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="eyebrow mb-3">Our doctors</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">Meet the team</h2>
            <p className="lead mt-4">Three general dentists and an endodontist, all under one roof.</p>
          </div>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {team.map((d) => (
              <li key={d.slug}>
                <Image src={d.photo} alt={`Dr. ${d.name}`} width={1200} height={1447} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-lg object-cover object-top" />
                <p className="eyebrow mt-5">{d.role}</p>
                <h3 className="mt-1 text-xl">Dr. {d.name}{d.credentials ? `, ${d.credentials}` : ""}</h3>
                <p className="mt-2 text-sm text-grey-600">{d.bio}</p>
                {d.bioIsPlaceholder && <p className="mt-2 text-xs text-grey-600"><strong className="text-ink-900">Placeholder:</strong> full bio to be supplied by the practice.</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Your first visit</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">What to expect</h2>
            <p className="mt-5 text-[0.95rem] text-grey-600 sm:text-base">
              Your first appointment includes a conversation about goals and health history, digital X-rays as needed and a thorough exam. We share photos and explain findings in simple terms. If time allows, a cleaning may be completed. You&apos;ll leave with a personalized plan, timeline and clear next steps.
            </p>
            <p className="mt-4 text-[0.95rem] text-grey-600 sm:text-base">
              Before you arrive, complete forms online to save time at check-in. Our team reviews benefits in advance and discusses costs openly. We welcome questions and second opinions.
            </p>
            <div className="mt-7"><Button href="/patient-resources/patient-forms/" variant="outline">New patient forms</Button></div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <Image src="/images/office/firstvisit_photo1-1000.webp" alt="A Highlandtown Dental Group dentist treating a patient" width={1000} height={1288} sizes="(min-width: 1024px) 340px, 50vw" className="row-span-2 h-full w-full rounded-lg object-cover" />
            <Image src="/images/office/firstvisit_photo2.webp" alt="A team member preparing instruments in a treatment room" width={1212} height={1604} sizes="(min-width: 1024px) 320px, 50vw" className="h-full w-full rounded-lg object-cover" />
            <Image src="/images/office/firstvisit_photo3.webp" alt="Two team members beside the digital charting screen" width={1212} height={944} sizes="(min-width: 1024px) 320px, 50vw" className="h-full w-full rounded-lg object-cover" />
          </div>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
