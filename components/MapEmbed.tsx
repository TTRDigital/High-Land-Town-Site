"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { practice } from "@/lib/data";

/** Click-to-load map: keeps the Google iframe (and its JS) off the critical path. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  if (loaded) {
    return (
      <iframe
        title={`Map of ${practice.name}`}
        src={practice.mapsEmbedUrl}
        className="aspect-[4/3] w-full rounded-2xl border-0 lg:aspect-auto lg:h-full lg:min-h-[320px]"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <button type="button" onClick={() => setLoaded(true)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-left lg:aspect-auto lg:h-full lg:min-h-[320px]">
      <Image src="/images/misc/map.webp" alt="" width={548} height={527} sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-navy-900/30 transition group-hover:bg-navy-900/40">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-navy-900 shadow-lift">
          <MapPin className="h-4 w-4 text-leaf-600" aria-hidden="true" /> Load map<span className="sr-only"> (interactive Google Map)</span>
        </span>
      </span>
    </button>
  );
}
