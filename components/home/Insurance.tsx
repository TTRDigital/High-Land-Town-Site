import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { InsuranceWall } from "@/components/InsuranceWall";
import { insurers } from "@/lib/data";

export function Insurance() {
  return (
    <Section id="insurance" ariaLabelledBy="insurance-title">
      <SectionHeading
        eyebrow="Insurance & financing"
        id="insurance-title"
        title={`We work with ${insurers.length} PPO dental plans`}
        text="Our coordinators verify benefits, share estimates before treatment and submit claims on your behalf. No insurance? You'll get transparent fees and flexible payment options."
      />
      <InsuranceWall />
      <div className="mt-8 text-center"><Button href="/patient-resources/financial-options/" variant="outline">Financial options</Button></div>
    </Section>
  );
}
