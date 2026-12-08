import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";

/** Sticky Call / Book bar on phones. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden" role="region" aria-label="Quick actions">
      <div className="grid grid-cols-2 gap-2">
        <a href={practice.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-harbor-700 bg-white font-semibold text-harbor-700">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call
        </a>
        <Link href={links.book} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-leaf-600 font-semibold text-white">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book Now
        </Link>
      </div>
    </div>
  );
}
