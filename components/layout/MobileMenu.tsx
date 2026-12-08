"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Tiny client island: a native <details> menu that re-mounts (and therefore closes) on every client-side navigation.
 * The menu contents are server-rendered and passed as children, so almost nothing hydrates.
 */
export function MobileMenu({ children, className }: { children: ReactNode; className?: string }) {
  const pathname = usePathname();
  return (
    <details key={pathname} className={className}>
      {children}
    </details>
  );
}
