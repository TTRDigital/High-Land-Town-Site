import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon, XIcon } from "@/components/SocialIcons";
import { practice, categories, services, servicePath, categoryPath } from "@/lib/data";
import { links } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const featured = services.filter((s) => s.featured);
  return (
    <footer className="bg-navy-900 pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/images/brand/logo-footer.webp" alt={`${practice.name} logo`} width={428} height={144} className="h-14 w-auto" />
            <p className="mt-4 max-w-sm text-white/75">
              Your neighborhood dentist on Eastern Avenue. Gentle, personalized dental care for all ages in Baltimore&apos;s Highlandtown community.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { href: practice.social.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: practice.social.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: practice.social.twitter, label: "X (Twitter)", Icon: XIcon },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-leaf-100">Contact</h2>
            <ul className="mt-4 space-y-3 text-white/85">
              <li>
                <a href={practice.phoneHref} className="inline-flex items-center gap-2 text-lg font-bold text-white hover:underline">
                  <Phone className="h-4 w-4 text-leaf-500" aria-hidden="true" /> {practice.phone}
                </a>
              </li>
              <li>
                <a href={links.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 hover:underline">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-leaf-500" aria-hidden="true" />
                  <span>{practice.address.street}<br />{practice.address.city}, {practice.address.regionShort} {practice.address.postalCode}</span>
                </a>
              </li>
            </ul>
            <h2 className="mt-7 font-sans text-sm font-bold uppercase tracking-[0.14em] text-leaf-100">
              <Clock className="mr-1.5 inline h-4 w-4" aria-hidden="true" />Hours
            </h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-white/85">
              {practice.hours.map((h) => (
                <div key={h.day} className="contents">
                  <dt>{h.day}</dt>
                  <dd className={h.open ? "" : "text-white/70"}>{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-leaf-100">Services</h2>
            <ul className="mt-4 space-y-2 text-white/85">
              {categories.map((c) => (
                <li key={c.slug}><Link href={categoryPath(c)} className="hover:underline">{c.name}</Link></li>
              ))}
              {featured.map((s) => (
                <li key={s.slug}><Link href={servicePath(s)} className="hover:underline">{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-leaf-100">Patients</h2>
            <ul className="mt-4 space-y-2 text-white/85">
              <li><Link href="/about-us/" className="hover:underline">About Us</Link></li>
              <li><Link href="/patient-resources/patient-forms/" className="hover:underline">Patient Forms</Link></li>
              <li><Link href="/patient-resources/financial-options/" className="hover:underline">Financial Options</Link></li>
              <li><Link href="/patient-resources/special-offers/" className="hover:underline">Special Offers</Link></li>
              <li><Link href="/patient-resources/gallery/" className="hover:underline">Smile Gallery</Link></li>
              <li><Link href="/patient-resources/reviews/" className="hover:underline">Reviews</Link></li>
              <li><Link href="/patient-resources/blog/" className="hover:underline">Blog</Link></li>
              <li><Link href="/contact-us/" className="hover:underline">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-white/60">
          <p>Invisalign and the Invisalign logo, among others, are trademarks of Align Technology, Inc., and are registered in the U.S. and other countries.</p>
          <p className="mt-2">
            Serving {practice.address.city} and {practice.serviceAreas.join(", ")}, {practice.address.region}.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
            <span>© {year} {practice.name}. All rights reserved.</span>
            <Link href="/privacy-policy/" className="hover:underline">Privacy Policy</Link>
            <Link href="/cookie-policy/" className="hover:underline">Cookie Policy</Link>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold uppercase tracking-wider">Staging site</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
