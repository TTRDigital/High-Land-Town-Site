import type { ReactNode } from "react";
import { Container } from "./Container";

type Tone = "white" | "mist" | "warm" | "offwhite" | "dark" | "sand";
const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-offwhite",
  offwhite: "bg-offwhite",
  warm: "bg-warm",
  sand: "bg-sand-100",
  dark: "bg-slate-900 on-dark",
};

export function Section({ children, tone = "offwhite", className = "", id, size, ariaLabelledBy }: { children: ReactNode; tone?: Tone; className?: string; id?: string; size?: "default" | "narrow" | "wide"; ariaLabelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={ariaLabelledBy} className={`section ${tones[tone]} ${className}`}>
      <Container size={size}>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, align = "center", id, light }: { eyebrow?: string; title: ReactNode; text?: string; align?: "center" | "left"; id?: string; light?: boolean }) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${a} mb-10 sm:mb-14 ${light ? "on-dark" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="text-[1.75rem] sm:text-[2.25rem]">{title}</h2>
      {text && <p className="lead mt-4">{text}</p>}
    </div>
  );
}
