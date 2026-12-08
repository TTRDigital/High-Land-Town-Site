import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { InsuranceWall } from "@/components/InsuranceWall";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { insurers, paymentNotes, practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Financial Options & Dental Insurance",
  description: `${practice.name} accepts ${insurers.length} PPO plans including Aetna, CareFirst, Cigna, Delta Dental, MetLife and UnitedHealthcare, plus CareCredit financing and HSA/FSA.`,
  path: "/patient-resources/financial-options/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Financial Options", path: "/patient-resources/financial-options/" }];

export default function FinancialOptionsPage() {
  return (
    <>
      <PageHero eyebrow="Patients" title="Financial options" text="Transparent fees, benefits verified before treatment, and flexible ways to pay." crumbs={crumbs} />
      <Section>
        <SectionHeading align="left" eyebrow="Insurance" title="PPO insurance plans we accept" />
        <InsuranceWall compact />
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {insurers.map((i) => <li key={i.name} className="rounded-lg bg-mist px-3 py-2 text-sm font-medium text-navy-900">{i.name}</li>)}
        </ul>
      </Section>
      <Section tone="mist">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading align="left" eyebrow="Payment" title="Ways to pay" />
            <ul className="space-y-3 text-ink-700">
              <li><strong className="text-navy-900">Co-pays and fee-for-service costs:</strong> we accept {paymentNotes.accepted.toLowerCase()}. {paymentNotes.notAccepted}.</li>
              <li><strong className="text-navy-900">HSA and FSA:</strong> accepted, with receipts for employer reimbursement when requested at checkout.</li>
              <li><strong className="text-navy-900">Financing:</strong> we work with the third-party financing group CareCredit® for larger cases.</li>
            </ul>
            <p className="mt-6 text-ink-700">
              If you have any questions regarding your budget and costs for your dental care, call us at <a className="font-semibold text-harbor-700 underline underline-offset-2" href={practice.phoneHref}>{practice.phone}</a>. Dr. Salar Barekatain and associates will also go over any concerns you may have about costs during your initial consultation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <a href={paymentNotes.careCreditUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-card hover:shadow-lift">
              <Image src={paymentNotes.careCreditLogo} alt="CareCredit" width={220} height={60} className="h-12 w-auto" />
              <span className="mt-4 text-sm text-ink-500">Apply for CareCredit financing (opens carecredit.com)</span>
            </a>
          </div>
        </div>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
