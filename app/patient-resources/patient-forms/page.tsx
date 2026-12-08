import type { Metadata } from "next";
import { FileText, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, links } from "@/lib/site";
import { practice } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "New Patient Forms",
  description: `Save time at check-in: complete ${practice.name}'s new patient forms online in English or Spanish before your first visit in Baltimore, MD.`,
  path: "/patient-resources/patient-forms/",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Patient Resources", path: "/patient-resources/" }, { name: "Patient Forms", path: "/patient-resources/patient-forms/" }];

export default function PatientFormsPage() {
  return (
    <>
      <PageHero eyebrow="Patients" title="Patient forms" text="If you're coming in for the first time, fill out your patient forms beforehand to save time at check-in." crumbs={crumbs} />
      <Section size="narrow">
        <p className="text-ink-700">
          Dr. Salar Barekatain and associates will take your oral and medical history into account to personalize your treatment and see what dental services you need to achieve your healthiest smile.
        </p>
        <div id="patient-forms" className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-dashed border-harbor-500/40 bg-white p-6 shadow-card">
            <FileText className="h-6 w-6 text-leaf-600" aria-hidden="true" />
            <h2 className="mt-3 text-xl">English patient form</h2>
            <Button href={links.patientForms} className="mt-4" variant="secondary">Open English form</Button>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-harbor-500/40 bg-white p-6 shadow-card">
            <FileText className="h-6 w-6 text-leaf-600" aria-hidden="true" />
            <h2 className="mt-3 text-xl">Formulario en español</h2>
            <Button href={links.patientForms} className="mt-4" variant="secondary">Abrir formulario</Button>
          </div>
        </div>
        <p className="mt-4 inline-flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span><strong>Placeholder:</strong> the live site links both buttons to a Weave online form. Replace with the practice&apos;s real English and Spanish intake forms once they sign.</span>
        </p>
      </Section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
