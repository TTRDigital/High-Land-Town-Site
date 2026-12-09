import { SectionHeading } from "@/components/ui/Section";
import { CompareGallery } from "@/components/BeforeAfter";
import { homepageCases } from "@/lib/data";

export function Gallery() {
  return (
    <section className="section bg-warm" id="gallery" aria-labelledby="gallery-title">
      <div className="container-x">
        <SectionHeading id="gallery-title" title="Before and After Photos" text="Real patients from our Baltimore office. Results vary from person to person." />
        <CompareGallery cases={homepageCases} />
      </div>
    </section>
  );
}
