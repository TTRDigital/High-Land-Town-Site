import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { TestimonialGrid } from "@/components/Testimonials";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, links } from "@/lib/site";
import { reviews, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Patient Reviews | Dentists in Baltimore, MD",
  description: `Read what patients say about ${practice.name}: ${practice.rating.value} stars from ${practice.rating.count}+ reviews. Looking for a new dentist in Baltimore? Call 410-327-5488.`,
  path: "/patient-resources/reviews/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Reviews", path: "/patient-resources/reviews/" }];

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Looking for new dentists in Baltimore, Maryland?" text="Our dentists and team always strive to give you the personalized treatment you deserve in an environment where you feel safe." crumbs={crumbs}>
        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
          <span className="font-display text-4xl text-white">{practice.rating.value}</span>
          <div>
            <Stars count={5} label={`${practice.rating.value} out of 5 stars`} />
            <p className="text-sm text-white/80">{practice.rating.count}+ patient reviews</p>
          </div>
        </div>
      </PageHero>
      <Section>
        <TestimonialGrid reviews={reviews} />
        <p className="mt-6 text-xs text-ink-500">Quotes are published on the practice&apos;s current website. The full live review feed (a DentalQore widget on the current site) will be replaced with a Google reviews embed once the practice signs.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={links.reviews}>Write a review on Google</Button>
          <Button href={links.book} variant="outline">Book your first visit</Button>
        </div>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
