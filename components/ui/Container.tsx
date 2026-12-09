import type { ReactNode } from "react";

export function Container({ children, className = "", size = "default" }: { children: ReactNode; className?: string; size?: "default" | "narrow" | "wide" }) {
  const w = size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-[1280px]" : "max-w-6xl";
  return <div className={`mx-auto w-full ${w} px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}
