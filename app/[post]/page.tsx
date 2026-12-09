import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, siteUrl } from "@/lib/site";
import { posts, practice } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ post: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[post]">): Promise<Metadata> {
  const { post } = await params;
  const p = posts.find((x) => x.slug === post);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/${p.slug}/` });
}

function renderInline(text: string) {
  // minimal **bold** support
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => (part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>));
}

export default async function PostPage({ params }: PageProps<"/[post]">) {
  const { post } = await params;
  const p = posts.find((x) => x.slug === post);
  if (!p) notFound();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Blog", path: "/patient-resources/blog/" }, { name: p.title, path: `/${p.slug}/` }];
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    datePublished: p.date,
    author: { "@type": "Organization", name: practice.name },
    publisher: { "@type": "Organization", name: practice.name },
    mainEntityOfPage: `${siteUrl}/${p.slug}/`,
  };
  return (
    <>
      <PageHero eyebrow={`Posted ${new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`} title={p.title} crumbs={crumbs} photo="skyline" />
      <section className="section bg-offwhite">
        <article className="prose-site container-x max-w-3xl">
          {p.body.map((para, i) => <p key={i}>{renderInline(para)}</p>)}
        </article>
      </section>
      <FinalCta />
      <JsonLd data={[breadcrumbSchema(crumbs), article]} />
    </>
  );
}
