import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { team, leadDentist } from "@/lib/data";
import { links } from "@/lib/site";

/** Lead doctor: copy left, large portrait right; associates as a quiet row underneath. */
export function Doctors() {
  const associates = team.slice(1);
  return (
    <section className="bg-warm" id="doctors" aria-labelledby="doctors-title">
      <div className="container-x grid items-end gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pb-8">
          <p className="eyebrow mb-3">{leadDentist.role} · Lead dentist</p>
          <h2 id="doctors-title" className="text-[1.75rem] sm:text-[2.25rem]">Meet Dr. {leadDentist.name}, {leadDentist.credentials}</h2>
          <p className="mt-5 text-[0.95rem] text-grey-600 sm:text-base">{leadDentist.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={links.book} className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-6 py-3 text-[0.95rem] font-medium text-white hover:bg-slate-900">Book a visit <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/about-us/" className="inline-flex items-center rounded-full border border-ink-900/50 px-6 py-3 text-[0.95rem] font-medium text-ink-900 hover:bg-white/60">More about the practice</Link>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <Image src={leadDentist.photo} alt={`Dr. ${leadDentist.name}, ${leadDentist.credentials}`} width={1200} height={1447} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/5] w-full rounded-lg object-cover object-top sm:aspect-[5/5]" />
        </div>
      </div>
      <div className="container-x border-t border-grey-300/70 py-10">
        <p className="eyebrow mb-5">Also caring for you</p>
        <ul className="grid gap-6 sm:grid-cols-3">
          {associates.map((d) => (
            <li key={d.slug} className="flex items-center gap-4">
              <Image src={d.photo} alt="" width={1200} height={1447} className="h-16 w-16 rounded-full object-cover object-top" />
              <div>
                <p className="text-[0.95rem] text-ink-900">Dr. {d.name}{d.credentials ? `, ${d.credentials}` : ""}</p>
                <p className="text-sm text-grey-600">{d.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
