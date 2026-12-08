import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Wallet, BadgePercent, Star, Images, Newspaper, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Patient Resources",
  description: "Patient forms, financial options, special offers, reviews, smile gallery and blog from Highlandtown Dental Group in Baltimore, MD.",
  path: "/patient-resources/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }];

const items = [
  { href: "/patient-resources/patient-forms/", Icon: FileText, title: "Patient Forms", text: "Complete your new-patient forms online before your visit, in English or Spanish." },
  { href: "/patient-resources/financial-options/", Icon: Wallet, title: "Financial Options", text: "16 PPO plans accepted, CareCredit financing, HSA/FSA." },
  { href: "/patient-resources/special-offers/", Icon: BadgePercent, title: "Special Offers", text: "Promotions for new patients, whitening and Invisalign." },
  { href: "/patient-resources/reviews/", Icon: Star, title: "Reviews", text: "What Baltimore patients say about their visits." },
  { href: "/patient-resources/gallery/", Icon: Images, title: "Smile Gallery", text: "Real before-and-after cases from our office." },
  { href: "/patient-resources/blog/", Icon: Newspaper, title: "Blog", text: "Tips and news from our dental team." },
];

export default function PatientResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Patients" title="Patient resources" text="We want to make things as easy as possible for our patients. Here's everything you need before, during and after your visit." crumbs={crumbs} />
      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ href, Icon, title, text }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-card">
                <Icon className="h-6 w-6 text-leaf-600" aria-hidden="true" />
                <h2 className="mt-3 text-xl">{title}</h2>
                <p className="mt-1 flex-1 text-sm text-ink-500">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700 group-hover:underline">Open <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
