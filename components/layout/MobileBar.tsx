import Link from "next/link";
import { Phone, CalendarDays, Navigation } from "lucide-react";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

/** Floating Call / Book / Directions pill on phones, after the reference builds. */
export function MobileBar() {
  const item = "flex flex-col items-center justify-center gap-0.5 rounded-full py-2 text-[11px] font-medium text-white/90";
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-full bg-slate-900/95 p-1.5 shadow-lift backdrop-blur lg:hidden" role="region" aria-label="Quick actions">
      <div className="grid grid-cols-3 items-center">
        <a href={practice.phoneHref} className={item}>
          <Phone className="h-4 w-4 text-sage-300" aria-hidden="true" /> Call
        </a>
        <Link href={links.book} className="flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[0.95rem] font-medium text-ink-900">
          <CalendarDays className="h-4 w-4" aria-hidden="true" /> Book a visit
        </Link>
        <a href={links.directions} target="_blank" rel="noopener noreferrer" className={item}>
          <Navigation className="h-4 w-4 text-sage-300" aria-hidden="true" /> Directions
        </a>
      </div>
    </div>
  );
}
