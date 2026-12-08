import { Quote } from "lucide-react";
import { Stars } from "@/components/ui/Stars";
import type { Review } from "@/lib/data";

export function TestimonialCard({ r }: { r: Review }) {
  return (
    <li className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-card">
      <Quote className="h-6 w-6 text-leaf-500" aria-hidden="true" />
      <p className="mt-3 flex-1 text-ink-700">&ldquo;{r.text}&rdquo;</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg text-navy-900">{r.name}</span>
        <Stars count={r.rating} />
      </div>
    </li>
  );
}

export function TestimonialGrid({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => <TestimonialCard key={r.name + r.source} r={r} />)}
    </ul>
  );
}
