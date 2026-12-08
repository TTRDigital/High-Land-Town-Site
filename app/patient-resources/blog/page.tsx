import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { posts, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: `Dental health tips and news from the team at ${practice.name} in Baltimore, MD.`,
  path: "/patient-resources/blog/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Blog", path: "/patient-resources/blog/" }];

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="From our dental team" text="Read our most recent posts." crumbs={crumbs} />
      <Section size="narrow">
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.slug} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
              <h2 className="mt-1 text-2xl"><Link href={`/${p.slug}/`} className="hover:underline">{p.title}</Link></h2>
              <p className="mt-2 text-ink-700">{p.excerpt}</p>
              <Link href={`/${p.slug}/`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-harbor-700 hover:underline">Read more <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
