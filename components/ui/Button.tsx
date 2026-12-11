import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px whitespace-nowrap";
const variants: Record<Variant, string> = {
  primary: "bg-lime-500 text-slate-900 hover:bg-lime-600",
  secondary: "bg-ink-900 text-white hover:bg-black",
  outline: "border border-ink-900/60 text-ink-900 hover:border-ink-900 hover:bg-white/60",
  "outline-light": "border border-white/60 text-white hover:border-white hover:bg-white/10",
  white: "bg-white text-ink-900 hover:bg-offwhite",
  ghost: "text-ink-900 hover:bg-black/5",
};
const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-[0.95rem] px-5 py-2.5",
  lg: "text-base px-6 py-3",
};

type Props = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function Button({ href, variant = "primary", size = "md", className = "", children, ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
