import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { practice } from "@/lib/data";
import { links } from "@/lib/site";
import { navItems } from "./nav";
import { MobileMenu } from "./MobileMenu";

const navLink = "inline-flex items-center gap-1 px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-900 transition hover:text-slate-700";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-50 h-[72px] bg-offwhite/95 backdrop-blur supports-[backdrop-filter]:bg-offwhite/85 lg:h-[80px]">
      <div className="container-x flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${practice.name} home`}>
          <Image src="/images/brand/logo.webp" alt="" width={423} height={144} priority className="h-10 w-auto lg:h-12" />
        </Link>

        {/* Desktop nav: hover / focus-within dropdowns, no JS */}
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {navItems.map((item) => (
              <li key={item.href} className="group relative">
                <Link href={item.href} className={navLink}>
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180" aria-hidden="true" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="w-72 rounded-lg border border-line bg-offwhite p-2 shadow-lift">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-md px-3 py-2 hover:bg-warm">
                            <span className="block text-[0.95rem] text-ink-900">{c.label}</span>
                            {c.description && <span className="block text-xs text-grey-600">{c.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link href={links.book} className="link-underline text-ink-900 hover:text-slate-700">Schedule Appointment</Link>
          <a href={practice.phoneHref} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-900 hover:text-slate-700">{practice.phone}</a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a href={practice.phoneHref} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-900 hover:bg-warm" aria-label={`Call ${practice.phone}`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          {/* Mobile menu: native <details>, keyboard accessible, closes on navigation */}
          <MobileMenu className="group/menu">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full text-ink-900 hover:bg-warm [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <Menu className="h-6 w-6 group-open/menu:hidden" aria-hidden="true" />
              <X className="hidden h-6 w-6 group-open/menu:block" aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-offwhite px-5 pb-32 pt-3 shadow-lift">
              <ul className="divide-y divide-line">
                {navItems.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <details className="group/sub">
                        <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg text-ink-900 [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <ChevronDown className="h-5 w-5 transition group-open/sub:rotate-180" aria-hidden="true" />
                        </summary>
                        <ul className="mb-3 rounded-lg bg-warm p-2">
                          <li><Link href={item.href} className="block rounded-md px-3 py-2.5 font-medium text-ink-900">All {item.label.toLowerCase()}</Link></li>
                          {item.children.map((c) => (
                            <li key={c.href}><Link href={c.href} className="block rounded-md px-3 py-2.5 text-ink-700">{c.label}</Link></li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link href={item.href} className="block py-4 text-lg text-ink-900">{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <Link href={links.book} className="inline-flex items-center justify-center rounded-full bg-slate-800 px-5 py-3 font-medium text-white">Schedule Appointment</Link>
                <a href={practice.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/60 px-5 py-3 font-medium text-ink-900">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call {practice.phone}
                </a>
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
