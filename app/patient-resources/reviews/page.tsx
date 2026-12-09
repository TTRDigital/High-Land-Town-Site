import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { GoogleG } from "@/components/GoogleG";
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
      <PageHero eyebrow="Reviews" title="Looking for new dentists in Baltimore, Maryland?" text="Our dentists and team always strive to give you the personalized treatment you deserve in an environment where you feel safe." crumbs={crumbs} photo="smiles">
        <div className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-ink-900">
          <GoogleG className="h-7 w-7" />
          <div>
            <p className="flex items-center gap-2 text-lg leading-none">{practice.rating.value} <Stars count={5} label={`${practice.rating.value} out of 5 stars`} /></p>
            <p className="mt-1 text-xs text-grey-600">{practice.rating.count}+ Google reviews</p>
          </div>
        </div>
      </PageHero>
      <section className="section bg-warm">
        <div className="container-x">
          <TestimonialGrid reviews={reviews} />
          <p className="mt-6 text-xs text-grey-600">Quotes are published on the practice&apos;s current website. The full live review feed (a DentalQore widget on the current site) will be replaced with a Google reviews embed once the practice signs.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={links.reviews}>Write a review on Google</Button>
            <Button href={links.book} variant="outline">Book your first visit</Button>
          </div>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
