import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { TestimonialGrid } from "@/components/Testimonials";
import { homepageReviews, practice } from "@/lib/data";
import { links } from "@/lib/site";

export function Reviews() {
  return (
    <Section tone="mist" id="reviews" ariaLabelledBy="reviews-title">
      <SectionHeading eyebrow="Why Baltimore patients choose us" id="reviews-title" title={`Rated ${practice.rating.value} by ${practice.rating.count}+ patients`} text="Every quote below was written by a Highlandtown Dental Group patient." />
      <TestimonialGrid reviews={homepageReviews.slice(0, 3)} />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/patient-resources/reviews/" variant="outline">Read more reviews</Button>
        <Button href={links.reviews} variant="ghost">Write a review</Button>
      </div>
    </Section>
  );
}
