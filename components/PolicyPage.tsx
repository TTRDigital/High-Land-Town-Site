import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import type { PolicyBlock } from "@/lib/data/policies";

export function PolicyPage({ title, blocks, crumbs, note }: { title: string; blocks: PolicyBlock[]; crumbs: Crumb[]; note?: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={crumbs} />
      <Section size="narrow">
        {note && <p className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">{note}</p>}
        <div className="prose-site">
          {blocks.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              {b.p && <p>{b.p}</p>}
              {b.ul && <ul>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          ))}
        </div>
      </Section>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
