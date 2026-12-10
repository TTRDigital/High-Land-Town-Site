"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code } from "lucide-react";
import type { GalleryCase } from "@/lib/data";

/** Draggable before/after compare: a native range input drives the clip, so it works with keyboard and touch. */
export function CompareSlider({ c, priority = false }: { c: GalleryCase; priority?: boolean }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure>
      <div className="relative aspect-[45/25] w-full select-none overflow-hidden rounded-lg bg-grey-200">
        <Image src={c.after} alt={`${c.label}: after treatment`} width={1125} height={612} priority={priority} sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={c.before} alt={`${c.label}: before treatment`} width={1125} height={612} priority={priority} sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-slate-900/85 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-offwhite/90 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-900">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `calc(${pos}% - 1px)` }} aria-hidden="true">
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-900 shadow-lift">
            <Code className="h-4 w-4" />
          </span>
        </div>
        <label htmlFor={id} className="sr-only">Compare before and after: {c.label}</label>
        <input id={id} type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="compare-range absolute inset-0 h-full w-full opacity-0 focus-visible:opacity-100" aria-valuetext={`${pos}% before`} />
      </div>
      <figcaption className="mt-3 text-sm text-ink-900">Compare before and after: <span className="font-medium">{c.label}</span></figcaption>
    </figure>
  );
}

/** Featured compare slider plus a thumbnail picker, after the reference builds. */
export function CompareGallery({ cases }: { cases: GalleryCase[] }) {
  const [active, setActive] = useState(0);
  const c = cases[active];
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <CompareSlider key={c.id} c={c} />
        <p className="mt-2 text-xs text-grey-600">Drag the handle, or focus it and use the arrow keys.</p>
      </div>
      <div className="lg:col-span-5">
        <p className="mb-3 text-sm font-medium text-ink-900">More cases</p>
        <ul className="grid grid-cols-3 gap-2" role="list">
          {cases.map((k, i) => (
            <li key={k.id}>
              <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Show ${k.label}`} className={`block w-full overflow-hidden rounded-md border-2 transition ${i === active ? "border-slate-700" : "border-transparent hover:border-grey-300"}`}>
                <Image src={k.after} alt="" width={1125} height={612} sizes="(min-width: 1024px) 160px, 30vw" className="aspect-[45/25] w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-grey-600">Patients shown with permission. Treatment details per case will be supplied by the practice.</p>
        <Link href="/patient-resources/gallery/" className="link-underline mt-6 text-ink-900 hover:text-slate-700">See the full gallery <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

/** Static side-by-side card for the gallery page. */
export function BeforeAfterCard({ c, priority = false }: { c: GalleryCase; priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-lg bg-offwhite">
      <div className="grid grid-cols-2 gap-0.5">
        <div className="relative">
          <Image src={c.before} alt={`${c.label}: before treatment`} width={1125} height={612} priority={priority} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-[23/12] w-full object-cover" />
          <span className="absolute left-2 top-2 rounded-md bg-slate-900/85 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">Before</span>
        </div>
        <div className="relative">
          <Image src={c.after} alt={`${c.label}: after treatment`} width={1125} height={612} priority={priority} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-[23/12] w-full object-cover" />
          <span className="absolute left-2 top-2 rounded-md bg-offwhite/90 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-900">After</span>
        </div>
      </div>
      <figcaption className="px-4 py-3 text-sm text-ink-900">{c.label}</figcaption>
    </figure>
  );
}
