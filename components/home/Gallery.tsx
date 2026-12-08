import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/BeforeAfter";
import { homepageCases, galleryCases } from "@/lib/data";

export function Gallery() {
  return (
    <Section tone="mist" id="gallery" ariaLabelledBy="gallery-title">
      <SectionHeading eyebrow="Smile gallery" id="gallery-title" title="Real results from real patients" text={`${galleryCases.length} before-and-after cases from our Baltimore office.`} />
      <BeforeAfterSlider cases={homepageCases} />
      <div className="mt-8 text-center"><Button href="/patient-resources/gallery/" variant="outline">See the full gallery</Button></div>
    </Section>
  );
}
