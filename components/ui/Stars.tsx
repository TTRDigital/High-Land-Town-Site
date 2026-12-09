import { Star } from "lucide-react";

export function Stars({ count = 5, className = "", label, size = "h-3.5 w-3.5" }: { count?: number; className?: string; label?: string; size?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} role="img" aria-label={label ?? `${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} aria-hidden="true" className={`${size} ${i < count ? "fill-star text-star" : "text-grey-300"}`} />
      ))}
    </span>
  );
}
