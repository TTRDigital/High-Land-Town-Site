import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { PhotoBand } from "@/components/home/PhotoBand";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Gallery } from "@/components/home/Gallery";
import { Doctors } from "@/components/home/Doctors";
import { Offer } from "@/components/home/Offer";
import { Reviews } from "@/components/home/Reviews";
import { Insurance } from "@/components/home/Insurance";
import { FaqSection } from "@/components/home/FaqSection";
import { Steps } from "@/components/home/Steps";
import { ContactSection } from "@/components/home/Contact";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { homepageFaqs, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: `Dentist Baltimore, MD | ${practice.name}`,
  description:
    "Need a dentist Baltimore trusts? Modern, compassionate care in Highlandtown: cleanings, crowns, implants, Invisalign, same-day emergencies. Call 410-327-5488.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <PhotoBand
        image="/images/office/firstvisit_photo1.webp"
        imageMobile="/images/office/firstvisit_photo1-1000.webp"
        width={2000}
        height={2575}
        alt="A Highlandtown Dental Group dentist treating a patient"
        position="50% 20%"
        title="A new standard in Baltimore dentistry"
        text="It's not just about teeth. It's about the confidence a healthy smile gives you every day."
        cta="Schedule a consultation"
        href="#contact"
      />
      <ServicesGrid />
      <Gallery />
      <Doctors />
      <Offer />
      <Reviews />
      <Insurance />
      <FaqSection />
      <Steps />
      <ContactSection />
      <JsonLd data={faqSchema(homepageFaqs)} />
    </>
  );
}
