import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { practice } from "@/lib/data";

export default function NotFound() {
  return (
    <Section size="narrow" className="text-center">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-leaf-600">404</p>
      <h1 className="mt-2 text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-4 text-ink-700">The link may be out of date. Head back home or call us at {practice.phone}.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/services/" variant="outline">Browse services</Button>
      </div>
    </Section>
  );
}
