import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { team, leadDentist } from "@/lib/data";

export function Doctors() {
  const associates = team.slice(1);
  return (
    <Section id="doctors" ariaLabelledBy="doctors-title">
      <SectionHeading eyebrow="Meet the doctors" id="doctors-title" title="A team that listens first" text="Four providers, including an endodontist, so complex care stays in one familiar office." />
      <div className="grid items-center gap-8 rounded-3xl bg-mist p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        <div className="lg:col-span-4">
          <Image src={leadDentist.photo} alt={`Dr. ${leadDentist.name}, ${leadDentist.credentials}`} width={476} height={574} sizes="(min-width: 1024px) 340px, 60vw" className="mx-auto w-full max-w-xs rounded-2xl object-cover shadow-card" />
        </div>
        <div className="lg:col-span-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-leaf-600">{leadDentist.role}</p>
          <h3 className="mt-1 text-3xl">Dr. {leadDentist.name}, {leadDentist.credentials}</h3>
          <p className="mt-4 text-ink-700">{leadDentist.bio}</p>
          <div className="mt-6"><Button href="/about-us/" variant="secondary">About our practice</Button></div>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {associates.map((d) => (
          <li key={d.slug} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
            <Image src={d.photo} alt="" width={96} height={116} className="h-20 w-16 rounded-xl object-cover object-top" />
            <div>
              <p className="font-display text-lg leading-tight text-navy-900">Dr. {d.name}{d.credentials ? `, ${d.credentials}` : ""}</p>
              <p className="text-sm text-ink-500">{d.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
