import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X, ChevronDown, MapPin } from "lucide-react";
import { practice, fullAddress } from "@/lib/data";
import { links } from "@/lib/site";
import { navItems } from "./nav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-5">
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {fullAddress}
            </a>
            <span className="text-white/80">Mon–Thu 9–6 · Fri 9–5 · Se habla Español</span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold uppercase tracking-wider text-white/90">Staging preview, not live</span>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:py-3">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${practice.name} home`}>
          <Image src="/images/brand/logo.webp" alt="" width={207} height={70} priority className="h-11 w-auto sm:h-12" />
        </Link>

        {/* Desktop nav: hover / focus-within dropdowns, no JS */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href} className="group relative">
                <Link href={item.href} className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-semibold text-ink-700 hover:bg-mist hover:text-navy-900">
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4 opacity-60 transition group-hover:rotate-180" aria-hidden="true" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="w-72 rounded-2xl border border-line bg-white p-2 shadow-lift">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-xl px-3 py-2 hover:bg-mist">
                            <span className="block text-sm font-semibold text-navy-900">{c.label}</span>
                            {c.description && <span className="block text-xs text-ink-500">{c.description}</span>}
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

        <div className="flex items-center gap-2">
          <a href={practice.phoneHref} className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-bold text-navy-900 hover:bg-mist md:inline-flex">
            <Phone className="h-4 w-4 text-leaf-600" aria-hidden="true" />
            {practice.phone}
          </a>
          <Link href={links.book} className="hidden rounded-full bg-leaf-600 px-5 py-2.5 text-[0.95rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgb(23_122_67_/_0.6)] hover:bg-leaf-700 sm:inline-flex">
            Book Now
          </Link>

          {/* Mobile menu: native <details>, keyboard accessible, closes on navigation */}
          <MobileMenu className="group/menu lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full text-navy-900 hover:bg-mist [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <Menu className="h-6 w-6 group-open/menu:hidden" aria-hidden="true" />
              <X className="hidden h-6 w-6 group-open/menu:block" aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-4 pb-28 pt-2 shadow-lift">
              <ul className="divide-y divide-line">
                {navItems.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <details className="group/sub">
                        <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-base font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <ChevronDown className="h-5 w-5 transition group-open/sub:rotate-180" aria-hidden="true" />
                        </summary>
                        <ul className="mb-2 rounded-xl bg-mist p-2">
                          <li><Link href={item.href} className="block rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-navy-900 hover:bg-white">All {item.label.toLowerCase()}</Link></li>
                          {item.children.map((c) => (
                            <li key={c.href}><Link href={c.href} className="block rounded-lg px-3 py-2.5 text-[0.95rem] text-ink-700 hover:bg-white">{c.label}</Link></li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link href={item.href} className="block py-3.5 text-base font-semibold text-navy-900">{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-2">
                <a href={practice.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-harbor-700 px-5 py-3 font-semibold text-harbor-700">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call {practice.phone}
                </a>
                <Link href={links.book} className="inline-flex items-center justify-center rounded-full bg-leaf-600 px-5 py-3 font-semibold text-white">Book Now</Link>
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
