import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow="Blog" title="From our dental team" text="Read our most recent posts." crumbs={crumbs} photo="skyline" />
      <section className="section bg-offwhite">
        <ul className="container-x max-w-3xl divide-y divide-grey-300/80 border-y border-grey-300/80">
          {posts.map((p) => (
            <li key={p.slug} className="py-8">
              <p className="eyebrow">{new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
              <h2 className="mt-2 text-2xl"><Link href={`/${p.slug}/`} className="hover:text-slate-700">{p.title}</Link></h2>
              <p className="mt-3 text-[0.95rem] text-grey-600">{p.excerpt}</p>
              <Link href={`/${p.slug}/`} className="link-underline mt-4 text-ink-900 hover:text-slate-700">Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
