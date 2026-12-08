import type { ReactNode } from "react";
import { Container } from "./Container";

type Tone = "white" | "mist" | "navy" | "sand" | "leaf";
const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  navy: "bg-navy-900 text-white",
  sand: "bg-sand-100",
  leaf: "bg-leaf-50",
};

export function Section({ children, tone = "white", className = "", id, size, ariaLabelledBy }: { children: ReactNode; tone?: Tone; className?: string; id?: string; size?: "default" | "narrow" | "wide"; ariaLabelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={ariaLabelledBy} className={`${tones[tone]} py-14 sm:py-20 ${className}`}>
      <Container size={size}>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, align = "center", id, light }: { eyebrow?: string; title: string; text?: string; align?: "center" | "left"; id?: string; light?: boolean }) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${a} mb-10 sm:mb-12`}>
      {eyebrow && <p className={`mb-2 text-sm font-bold uppercase tracking-[0.14em] ${light ? "text-leaf-100" : "text-leaf-600"}`}>{eyebrow}</p>}
      <h2 id={id} className={`text-3xl sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/80" : "text-ink-500"}`}>{text}</p>}
    </div>
  );
}
