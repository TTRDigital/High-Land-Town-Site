import Image from "next/image";
import { SectionHeading } from "@/components/ui/Section";
import { practice } from "@/lib/data";

/** Three real photos from the practice, each matched to the claim beside it. */
const pillars = [
  { img: "/images/office/firstvisit_photo3.webp", w: 1212, h: 944, alt: "Two Highlandtown Dental Group team members beside the digital charting screen", title: "Planned Before We Begin", text: "Digital X-rays, CBCT imaging and iTero® scanning let you see what we see before any treatment starts." },
  { img: "/images/gallery/case-11-after.webp", w: 1350, h: 735, alt: "A real Highlandtown Dental Group patient's smile after treatment", title: "Results You Can See", text: "Real patient results from our own office. Crowns, implants and veneers planned to look natural and last for years." },
  { img: "/images/office/firstvisit_photo2.webp", w: 1212, h: 1604, alt: "A Highlandtown Dental Group team member at work in a treatment room", title: "Care in Your Language", text: "Four providers, including an endodontist, with forms and care available in English and Spanish." },
];

export function Pillars() {
  return (
    <section className="section bg-warm pb-0 sm:pb-0 lg:pb-0" aria-labelledby="pillars-title">
      <div className="container-x">
        <SectionHeading id="pillars-title" title={`Exceptional Smiles. Only at ${practice.name}.`} text="Our team is here to give you a smile you're genuinely proud of, planned carefully and done right the first time." />
      </div>
      <ul className="grid gap-px bg-warm sm:grid-cols-3">
        {pillars.map((p) => (
          <li key={p.title} className="bg-warm">
            <Image src={p.img} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-[16/10]" />
            <div className="px-5 py-6 sm:px-4 lg:px-6">
              <h3 className="text-xl">{p.title}</h3>
              <p className="mt-2 text-[0.95rem] text-grey-600">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
