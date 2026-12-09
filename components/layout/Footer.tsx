import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MapPin, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon, XIcon } from "@/components/SocialIcons";
import { practice, categories, services, servicePath, categoryPath } from "@/lib/data";
import { links } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const featured = services.filter((s) => s.featured);
  const col = "space-y-2.5 text-[0.95rem] text-white/80";
  const head = "eyebrow mb-5 !text-white";
  return (
    <footer className="on-dark bg-slate-900 pb-28 lg:pb-0">
      <div className="container-x">
        {/* Book band */}
        <div className="flex flex-col gap-6 border-b border-white/15 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-3"><span className="h-px w-8 bg-sage-300" aria-hidden="true" />New patients welcome</p>
            <h2 className="text-2xl sm:text-3xl">Book your visit at <em>{practice.name}.</em></h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={links.book} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-ink-900 hover:bg-offwhite">Book online <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a href={practice.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-medium text-white hover:bg-white/10"><Phone className="h-4 w-4" aria-hidden="true" /> {practice.phone}</a>
          </div>
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-3">
            <Image src="/images/brand/logo-footer.webp" alt={`${practice.name} logo`} width={428} height={144} className="h-12 w-auto" />
            <p className="mt-5 max-w-xs text-[0.95rem] text-white/75">
              Comfortable, personalized dentistry for all ages, on Eastern Avenue in Baltimore&apos;s Highlandtown neighborhood.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: practice.social.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: practice.social.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: practice.social.twitter, label: "X (Twitter)", Icon: XIcon },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:bg-white/10">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Practice">
            <h2 className={head}>Practice</h2>
            <ul className={col}>
              <li><Link href="/about-us/" className="hover:text-white">Our Practice</Link></li>
              <li><Link href="/services/" className="hover:text-white">Services</Link></li>
              <li><Link href="/patient-resources/gallery/" className="hover:text-white">Before &amp; After</Link></li>
              <li><Link href="/patient-resources/reviews/" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/patient-resources/blog/" className="hover:text-white">Blog</Link></li>
              <li><Link href="/contact-us/" className="hover:text-white">Contact</Link></li>
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Popular services">
            <h2 className={head}>Popular services</h2>
            <ul className={col}>
              {featured.map((s) => (
                <li key={s.slug}><Link href={servicePath(s)} className="hover:text-white">{s.name}</Link></li>
              ))}
              {categories.slice(0, 2).map((c) => (
                <li key={c.slug}><Link href={categoryPath(c)} className="hover:text-white">{c.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Patient resources">
            <h2 className={head}>Patient resources</h2>
            <ul className={col}>
              <li><Link href="/patient-resources/special-offers/" className="hover:text-white">Special Offers</Link></li>
              <li><Link href="/patient-resources/financial-options/" className="hover:text-white">Insurance &amp; Financing</Link></li>
              <li><Link href="/patient-resources/patient-forms/" className="hover:text-white">Patient Forms</Link></li>
              <li><Link href={links.book} className="hover:text-white">Book Online</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={head}>Hours &amp; location</h2>
            <ul className="space-y-3 text-[0.95rem] text-white/80">
              <li className="flex gap-2.5"><MapPin className="mt-1 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" /><a href={links.directions} target="_blank" rel="noopener noreferrer" className="hover:text-white">{practice.address.street}<br />{practice.address.city}, {practice.address.regionShort} {practice.address.postalCode}</a></li>
              <li className="flex gap-2.5"><Phone className="mt-1 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" /><a href={practice.phoneHref} className="hover:text-white">{practice.phone}</a></li>
              <li className="flex gap-2.5"><Clock className="mt-1 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" /><span className="whitespace-nowrap">Mon – Thu: 9am – 6pm<br />Fri: 9am – 5pm<br />Sat – Sun: Closed</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 py-6 text-xs text-white/75">
          <p>Invisalign and the Invisalign logo, among others, are trademarks of Align Technology, Inc., and are registered in the U.S. and other countries. Serving {practice.address.city} and {practice.serviceAreas.join(", ")}, {practice.address.region}.</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p>© {year} {practice.name}. All rights reserved.</p>
            <p className="flex flex-wrap gap-x-5 gap-y-1">
              <Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
              <Link href="/cookie-policy/" className="hover:text-white">Cookie Policy</Link>
              <span className="uppercase tracking-wider">Staging preview</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
