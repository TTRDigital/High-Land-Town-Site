import Link from "next/link";
import { Stars } from "@/components/ui/Stars";
import { GoogleG } from "@/components/GoogleG";
import { TestimonialRail } from "@/components/Testimonials";
import { homepageReviews, practice } from "@/lib/data";
import { links } from "@/lib/site";

export function Reviews() {
  return (
    <section className="section bg-warm" id="reviews" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">Reviews</p>
            <h2 id="reviews-title" className="text-[1.75rem] sm:text-[2.25rem]">Trusted by Baltimore families</h2>
          </div>
          <div className="inline-flex items-center gap-3 self-start rounded-lg bg-white px-4 py-3 shadow-card sm:self-auto">
            <GoogleG className="h-7 w-7" />
            <div>
              <p className="flex items-center gap-2 text-lg leading-none text-ink-900">{practice.rating.value} <Stars count={5} label={`${practice.rating.value} out of 5 stars`} /></p>
              <p className="mt-1 text-xs text-grey-600">{practice.rating.count}+ Google reviews</p>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <TestimonialRail reviews={homepageReviews} />
        </div>
        <p className="mt-4 text-xs text-grey-600">
          Reviews are shown exactly as published by the practice. <Link href="/patient-resources/reviews/" className="underline underline-offset-2 hover:text-ink-900">Read them all</Link> or <a href={links.reviews} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-900">leave one</a>.
        </p>
      </div>
    </section>
  );
}
