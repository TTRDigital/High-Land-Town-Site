import Link from "next/link";

/** Kept so the legacy URL exists in the export; vercel.json 301s it before this ever renders. */
export function RedirectStub({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <section className="section bg-offwhite">
        <div className="container-x max-w-3xl">
          <h1 className="text-2xl">This page has moved</h1>
          <p className="mt-3 text-grey-600">Continue to <Link href={to} className="text-ink-900 underline underline-offset-2">{label}</Link>.</p>
        </div>
      </section>
    </>
  );
}
