import { ClipboardList } from "lucide-react";
import { practice } from "@/lib/data";

/**
 * PLACEHOLDER for the GoHighLevel (GHL) appointment-request form.
 * Replace the inner <div> with the GHL embed <iframe> once the practice signs.
 * Used on: homepage contact section and /contact-us/.
 */
export function GhlFormPlaceholder({ compact = false }: { compact?: boolean }) {
  return (
    <div id="contact-form" className="rounded-2xl border-2 border-dashed border-harbor-500/40 bg-white p-6 sm:p-8 shadow-card">
      <div className="flex items-start gap-3">
        <span className="rounded-full bg-harbor-100 p-2 text-harbor-700" aria-hidden="true"><ClipboardList className="h-5 w-5" /></span>
        <div>
          <h3 className="text-xl font-display">Request an appointment</h3>
          <p className="mt-1 text-sm text-ink-500">
            <strong className="text-harbor-700">Placeholder:</strong> the GoHighLevel appointment form will be embedded here. Until then, call{" "}
            <a className="font-semibold text-harbor-700 underline underline-offset-2" href={practice.phoneHref}>{practice.phone}</a>.
          </p>
        </div>
      </div>
      {!compact && (
        <form className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Appointment request form (placeholder, not connected)">
          <label className="text-sm font-medium">Name<input disabled className="mt-1 w-full rounded-lg border border-line bg-mist px-3 py-2" placeholder="Your name" /></label>
          <label className="text-sm font-medium">Phone<input disabled className="mt-1 w-full rounded-lg border border-line bg-mist px-3 py-2" placeholder="(410) 555-0100" /></label>
          <label className="text-sm font-medium sm:col-span-2">Email<input disabled className="mt-1 w-full rounded-lg border border-line bg-mist px-3 py-2" placeholder="you@example.com" /></label>
          <label className="text-sm font-medium sm:col-span-2">How can we help?<textarea disabled rows={3} className="mt-1 w-full rounded-lg border border-line bg-mist px-3 py-2" placeholder="Cleaning, toothache, Invisalign consultation…" /></label>
          <p className="sm:col-span-2 text-xs text-ink-500">This form is not connected on the staging site.</p>
        </form>
      )}
    </div>
  );
}
