import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Doctors } from "@/components/home/Doctors";
import { Offer } from "@/components/home/Offer";
import { Gallery } from "@/components/home/Gallery";
import { Insurance } from "@/components/home/Insurance";
import { Reviews } from "@/components/home/Reviews";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/Contact";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { homepageFaqs, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: `Dentist Baltimore, MD | ${practice.name}`,
  description:
    "Need a dentist Baltimore trusts? Modern, compassionate care in Highlandtown: cleanings, crowns, implants, Invisalign and same-day emergencies. Call 410-327-5488 or book online.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <Doctors />
      <Offer />
      <Gallery />
      <Insurance />
      <Reviews />
      <FaqSection />
      <ContactSection />
      <FinalCta />
      <JsonLd data={faqSchema(homepageFaqs)} />
    </>
  );
}
