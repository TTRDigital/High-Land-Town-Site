import { Phone, MapPin, Clock, Navigation, ArrowRight } from "lucide-react";
import Link from "next/link";
import { MapEmbed } from "@/components/MapEmbed";
import { GhlFormPlaceholder } from "@/components/GhlFormPlaceholder";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

export function HoursTable({ light, compact = true }: { light?: boolean; compact?: boolean }) {
  const rows = compact
    ? [
        { day: "Monday – Thursday", label: "9am – 6pm", open: true },
        { day: "Friday", label: "9am – 5pm", open: true },
        { day: "Saturday & Sunday", label: "Closed", open: false },
      ]
    : practice.hours.map((h) => ({ day: h.day, label: h.label, open: !!h.open }));
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[0.95rem] ${light ? "text-white/85" : "text-ink-800"}`}>
      {rows.map((h) => (
        <div key={h.day} className="contents">
          <dt>{h.day}</dt>
          <dd className={h.open ? "" : light ? "text-white/60" : "text-grey-600"}>{h.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Row({ Icon, children }: { Icon: typeof Phone; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink-900" aria-hidden="true"><Icon className="h-4 w-4" /></span>
      <div className="pt-1.5">{children}</div>
    </li>
  );
}

export function ContactSection({ showForm = true, tone = "warm" }: { showForm?: boolean; tone?: "warm" | "offwhite" }) {
  return (
    <section className={`section ${tone === "warm" ? "bg-warm" : "bg-offwhite"}`} id="contact" aria-labelledby="contact-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Visit us</p>
            <h2 id="contact-title" className="text-[1.75rem] sm:text-[2.25rem]">Visit {practice.name} in Highlandtown</h2>
            <ul className="mt-8 space-y-6">
              <Row Icon={MapPin}>
                <p className="text-ink-900">{practice.address.street}</p>
                <p className="text-grey-600">{practice.address.city}, {practice.address.regionShort} {practice.address.postalCode}</p>
              </Row>
              <Row Icon={Phone}>
                <a href={practice.phoneHref} className="text-ink-900 hover:underline">{practice.phone}</a>
                <p className="text-grey-600">Se habla Español</p>
              </Row>
              <Row Icon={Clock}><HoursTable /></Row>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={links.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-900/50 px-5 py-2.5 text-[0.95rem] font-medium text-ink-900 hover:bg-white/60"><Navigation className="h-4 w-4" aria-hidden="true" /> Get directions</a>
              <Link href={links.book} className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-5 py-2.5 text-[0.95rem] font-medium text-white hover:bg-slate-900">Book an appointment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <p className="mt-8 text-sm text-grey-600">Easy to reach from {practice.serviceAreas.join(", ")} and across Baltimore.</p>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
            {showForm && <div className="mt-6"><GhlFormPlaceholder compact /></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
