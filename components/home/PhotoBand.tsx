import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Full-bleed photo band with a short statement and an underlined link. Pass a real, high-resolution photo. */
export function PhotoBand({
  image, imageMobile, width, height, alt = "", position = "50% 50%", eyebrow, title, text, cta, href, align = "left",
}: { image: string; imageMobile?: string; width: number; height: number; alt?: string; position?: string; eyebrow?: string; title: string; text?: string; cta: string; href: string; align?: "left" | "center" }) {
  return (
    <section className="on-dark relative isolate flex min-h-[420px] items-end overflow-hidden bg-slate-900 sm:min-h-[560px]" aria-label={title}>
      <picture className="absolute inset-0 -z-10">
        {imageMobile && <source media="(max-width: 640px)" srcSet={imageMobile} />}
        <Image src={image} alt={alt} width={width} height={height} sizes="100vw" className="h-full w-full object-cover" style={{ objectPosition: position }} />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-slate-900/10" aria-hidden="true" />
      <div className={`container-x relative pb-14 pt-24 sm:pb-16 ${align === "center" ? "text-center" : ""}`}>
        <div className={`max-w-lg ${align === "center" ? "mx-auto" : ""}`}>
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="text-2xl uppercase tracking-[0.08em] sm:text-3xl">{title}</h2>
          {text && <p className="lead mt-3">{text}</p>}
          <Link href={href} className="link-underline mt-6 text-white hover:text-sage-300">{cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
