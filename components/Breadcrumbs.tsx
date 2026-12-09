import Link from "next/link";
import type { Crumb } from "@/lib/schema";

export function Breadcrumbs({ crumbs, light }: { crumbs: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${light ? "text-white/70" : "text-grey-600"}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={light ? "text-white" : "text-ink-900"}>{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:underline underline-offset-4">{c.name}</Link>
              )}
              {!last && <span aria-hidden="true" className="opacity-50">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
