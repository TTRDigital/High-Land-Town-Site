import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

export function FinalCta({ title = "Ready for a healthier, more confident smile?", text = "Book online in seconds or call our Baltimore office. New patients are always welcome." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20" aria-labelledby="final-cta-title">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="final-cta-title" className="text-3xl text-white sm:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={links.book} size="lg">Book Now</Button>
          <Button href={practice.phoneHref} variant="white" size="lg"><Phone className="h-4 w-4 text-leaf-600" aria-hidden="true" /> Call {practice.phone}</Button>
        </div>
      </div>
    </section>
  );
}
