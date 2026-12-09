"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { practice } from "@/lib/data";

/** Click-to-load map: keeps the Google iframe (and its JS) off the critical path. */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const box = `aspect-[4/3] w-full overflow-hidden rounded-lg lg:aspect-auto lg:h-full lg:min-h-[360px] ${className}`;
  if (loaded) {
    return (
      <iframe
        title={`Map of ${practice.name}`}
        src={practice.mapsEmbedUrl}
        className={`${box} border-0`}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <button type="button" onClick={() => setLoaded(true)} className={`group relative block text-left ${box}`}>
      <Image src="/images/misc/map.webp" alt="" width={1096} height={1054} sizes="(min-width: 1024px) 640px, 100vw" className="absolute inset-0 h-full w-full object-cover saturate-[0.6]" />
      <span className="absolute inset-0 flex items-center justify-center bg-slate-900/15 transition group-hover:bg-slate-900/25">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.95rem] font-medium text-ink-900 shadow-lift">
          <MapPin className="h-4 w-4" aria-hidden="true" /> Load map<span className="sr-only"> (interactive Google Map)</span>
        </span>
      </span>
    </button>
  );
}
