import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow="Patients" title="Financial options" text="Transparent fees, benefits verified before treatment, and flexible ways to pay." crumbs={crumbs} photo="garden" />
      <section className="section on-dark bg-slate-900">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">Insurance</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">PPO insurance plans we accept</h2>
          </div>
          <InsuranceWall compact />
          <ul className="mt-8 grid gap-2 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-4">
            {insurers.map((i) => <li key={i.name} className="border-b border-white/15 py-2">{i.name}</li>)}
          </ul>
        </div>
      </section>
      <section className="section bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Payment</p>
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">Ways to pay</h2>
            <ul className="mt-6 divide-y divide-grey-300/80 border-y border-grey-300/80 text-[0.95rem] text-grey-600">
              <li className="py-4"><strong className="block text-ink-900">Co-pays and fee-for-service costs</strong>We accept {paymentNotes.accepted.toLowerCase()}. {paymentNotes.notAccepted}.</li>
              <li className="py-4"><strong className="block text-ink-900">HSA and FSA</strong>Accepted, with receipts for employer reimbursement when requested at checkout.</li>
              <li className="py-4"><strong className="block text-ink-900">Financing</strong>We work with the third-party financing group CareCredit® for larger cases.</li>
            </ul>
            <p className="mt-6 text-[0.95rem] text-grey-600">
              If you have any questions regarding your budget and costs for your dental care, call us at <a className="text-ink-900 underline underline-offset-2" href={practice.phoneHref}>{practice.phone}</a>. Dr. Salar Barekatain and associates will also go over any concerns you may have about costs during your initial consultation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <a href={paymentNotes.careCreditUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center rounded-lg bg-warm p-10 text-center transition hover:shadow-card">
              <Image src={paymentNotes.careCreditLogo} alt="CareCredit" width={220} height={60} className="h-12 w-auto" />
              <span className="mt-4 text-sm text-grey-600">Apply for CareCredit financing (opens carecredit.com)</span>
            </a>
          </div>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
