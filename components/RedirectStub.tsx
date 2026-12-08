import Link from "next/link";
import { Section } from "@/components/ui/Section";

/** Kept so the legacy URL exists in the export; vercel.json 301s it before this ever renders. */
export function RedirectStub({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <Section size="narrow">
        <h1 className="text-2xl">This page has moved</h1>
        <p className="mt-3 text-ink-700">Continue to <Link href={to} className="font-semibold text-harbor-700 underline underline-offset-2">{label}</Link>.</p>
      </Section>
    </>
  );
}
