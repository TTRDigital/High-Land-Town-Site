import { practice } from "@/lib/data";

/**
 * PLACEHOLDER for the GoHighLevel (GHL) appointment-request form.
 * Replace the inner <div> with the GHL embed <iframe> once the practice signs.
 * Used on: homepage contact section (compact) and /contact-us/ (full).
 */
export function GhlFormPlaceholder({ compact = false, headingLevel = 3 }: { compact?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const field = "mt-1 w-full rounded-md border border-grey-300 bg-white px-3 py-2.5 text-[0.95rem]";
  return (
    <div id="contact-form" className="rounded-lg border border-dashed border-grey-400 bg-offwhite/70 p-6 sm:p-8">
      <H className="text-xl">Request an appointment</H>
      <p className="mt-1 text-sm text-grey-600">
        <strong className="text-ink-900">Placeholder:</strong> the GoHighLevel appointment form will be embedded here. Until then, call{" "}
        <a className="underline underline-offset-2 hover:text-ink-900" href={practice.phoneHref}>{practice.phone}</a>.
      </p>
      {!compact && (
        <form className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Appointment request form (placeholder, not connected)">
          <label className="text-sm text-ink-900">Name<input disabled className={field} placeholder="Your name" /></label>
          <label className="text-sm text-ink-900">Phone<input disabled className={field} placeholder="(410) 555-0100" /></label>
          <label className="text-sm text-ink-900 sm:col-span-2">Email<input disabled className={field} placeholder="you@example.com" /></label>
          <label className="text-sm text-ink-900 sm:col-span-2">How can we help?<textarea disabled rows={3} className={field} placeholder="Cleaning, toothache, Invisalign consultation…" /></label>
          <p className="text-xs text-grey-600 sm:col-span-2">This form is not connected on the staging site.</p>
        </form>
      )}
    </div>
  );
}
