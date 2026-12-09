import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BeforeAfterCard, CompareGallery } from "@/components/BeforeAfter";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { galleryCases, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Smile Gallery | Before & After",
  description: `${galleryCases.length} real before-and-after smiles from ${practice.name} in Baltimore, MD. Call 410-327-5488 to start your own transformation.`,
  path: "/patient-resources/gallery/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Gallery", path: "/patient-resources/gallery/" }];

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Smile gallery" title="Before & after" text="Take a look at the smiles our dentists and team have worked hard to improve. Every case is a real Highlandtown Dental Group patient." crumbs={crumbs} photo="smiles" />
      <section className="section bg-warm">
        <div className="container-x"><CompareGallery cases={galleryCases.slice(0, 6)} /></div>
      </section>
      <section className="section bg-offwhite">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">All cases</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">{galleryCases.length} real results</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryCases.map((c) => (
              <li key={c.id} className="space-y-3">
                <BeforeAfterCard c={c} />
                {c.before2 && c.after2 && <BeforeAfterCard c={{ ...c, label: `${c.label} (second view)`, before: c.before2, after: c.after2 }} />}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-grey-600">Treatment labels are not published on the current site, so cases are numbered rather than described. Ask the practice for treatment details per case before launch.</p>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
