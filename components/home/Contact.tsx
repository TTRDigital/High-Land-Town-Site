import { Phone, MapPin, Clock } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { MapEmbed } from "@/components/MapEmbed";
import { GhlFormPlaceholder } from "@/components/GhlFormPlaceholder";
import { practice, fullAddress } from "@/lib/data";
import { links } from "@/lib/site";

export function HoursTable({ light }: { light?: boolean }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm ${light ? "text-white/85" : "text-ink-700"}`}>
      {practice.hours.map((h) => (
        <div key={h.day} className="contents">
          <dt className="font-semibold">{h.day}</dt>
          <dd className={h.open ? "" : "text-ink-500"}>{h.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactSection({ showForm = true }: { showForm?: boolean }) {
  return (
    <Section tone="mist" id="contact" ariaLabelledBy="contact-title">
      <SectionHeading eyebrow="Visit us" id="contact-title" title="On Eastern Avenue in Highlandtown" text={`Easy to reach from ${practice.serviceAreas.slice(0, 4).join(", ")} and across Baltimore.`} />
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy-900">{fullAddress}</p>
                  <a href={links.directions} target="_blank" rel="noopener noreferrer" className="text-sm text-harbor-700 underline underline-offset-2">Get directions</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                <a href={practice.phoneHref} className="text-xl font-bold text-navy-900 hover:underline">{practice.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-leaf-600" aria-hidden="true" />
                <HoursTable />
              </li>
            </ul>
          </div>
          <MapEmbed />
        </div>
        <div className="lg:col-span-7">{showForm && <GhlFormPlaceholder />}</div>
      </div>
    </Section>
  );
}
