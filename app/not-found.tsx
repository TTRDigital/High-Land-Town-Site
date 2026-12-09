import { Button } from "@/components/ui/Button";
import { practice } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="section bg-offwhite">
      <div className="container-x max-w-3xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl">We couldn&apos;t find that page</h1>
        <p className="lead mt-4">The link may be out of date. Head back home or call us at {practice.phone}.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services/" variant="outline">Browse services</Button>
        </div>
      </div>
    </section>
  );
}
