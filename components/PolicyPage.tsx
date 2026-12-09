import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import type { PolicyBlock } from "@/lib/data/policies";

export function PolicyPage({ title, blocks, crumbs, note }: { title: string; blocks: PolicyBlock[]; crumbs: Crumb[]; note?: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={crumbs} photo="skyline" />
      <section className="section bg-offwhite">
        <div className="container-x max-w-3xl">
        {note && <p className="mb-6 text-xs text-grey-600"><strong className="text-ink-900">Note:</strong> {note}</p>}
        <div className="prose-site">
          {blocks.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              {b.p && <p>{b.p}</p>}
              {b.ul && <ul>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          ))}
        </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
