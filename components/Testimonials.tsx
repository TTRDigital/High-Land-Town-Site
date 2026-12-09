import { Stars } from "@/components/ui/Stars";
import { GoogleG } from "@/components/GoogleG";
import type { Review } from "@/lib/data";

export function TestimonialCard({ r, className = "" }: { r: Review; className?: string }) {
  return (
    <li className={`flex h-full flex-col rounded-lg bg-white p-6 shadow-card ${className}`}>
      <div className="flex items-center justify-between">
        <Stars count={r.rating} />
        <GoogleG className="h-4 w-4" />
      </div>
      <p className="mt-4 flex-1 text-[0.95rem] text-ink-800">&ldquo;{r.text}&rdquo;</p>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-warm text-sm font-medium text-ink-900" aria-hidden="true">{r.name.charAt(0)}</span>
        <div>
          <p className="text-sm font-medium text-ink-900">{r.name}</p>
          <p className="text-xs text-grey-600">{r.source}</p>
        </div>
      </div>
    </li>
  );
}

export function TestimonialGrid({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => <TestimonialCard key={r.name + r.source} r={r} />)}
    </ul>
  );
}

/** Horizontal, scroll-snapping rail (no JS). */
export function TestimonialRail({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="rail -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      {reviews.map((r) => <TestimonialCard key={r.name + r.source} r={r} className="w-[85vw] max-w-sm shrink-0 sm:w-80" />)}
    </ul>
  );
}
