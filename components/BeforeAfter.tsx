"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryCase } from "@/lib/data";

export function BeforeAfterCard({ c, priority = false }: { c: GalleryCase; priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="grid grid-cols-2 gap-0.5">
        <div className="relative">
          <Image src={c.before} alt={`${c.label}: before treatment`} width={460} height={240} priority={priority} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-[23/12] w-full object-cover" />
          <span className="absolute left-2 top-2 rounded-full bg-navy-900/85 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">Before</span>
        </div>
        <div className="relative">
          <Image src={c.after} alt={`${c.label}: after treatment`} width={460} height={240} priority={priority} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-[23/12] w-full object-cover" />
          <span className="absolute left-2 top-2 rounded-full bg-leaf-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">After</span>
        </div>
      </div>
      <figcaption className="px-4 py-2.5 text-sm font-semibold text-navy-900">{c.label}</figcaption>
    </figure>
  );
}

/** Simple, accessible slider: one case per view on mobile, three on desktop. */
export function BeforeAfterSlider({ cases }: { cases: GalleryCase[] }) {
  const [i, setI] = useState(0);
  const n = cases.length;
  const prev = () => setI((v) => (v - 1 + n) % n);
  const next = () => setI((v) => (v + 1) % n);
  const visible = [cases[i], cases[(i + 1) % n], cases[(i + 2) % n]];
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3" aria-live="polite">
        {visible.map((c, k) => (
          <div key={c.id} className={k === 0 ? "" : "hidden lg:block"}>
            <BeforeAfterCard c={c} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button type="button" onClick={prev} aria-label="Previous case" className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-harbor-700 text-harbor-700 hover:bg-harbor-50">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <span className="text-sm text-ink-500">{i + 1} / {n}</span>
        <button type="button" onClick={next} aria-label="Next case" className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-harbor-700 text-harbor-700 hover:bg-harbor-50">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
