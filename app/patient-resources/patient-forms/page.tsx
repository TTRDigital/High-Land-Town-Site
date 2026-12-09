import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow="Patients" title="Patient forms" text="If you're coming in for the first time, fill out your patient forms beforehand to save time at check-in." crumbs={crumbs} photo="garden" />
      <section className="section bg-offwhite">
        <div className="container-x max-w-3xl">
          <p className="text-[0.95rem] text-grey-600 sm:text-base">
            Dr. Salar Barekatain and associates will take your oral and medical history into account to personalize your treatment and see what dental services you need to achieve your healthiest smile.
          </p>
          <div id="patient-forms" className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-dashed border-grey-400 bg-warm/60 p-6">
              <p className="eyebrow">English</p>
              <h2 className="mt-2 text-xl">New patient form</h2>
              <Button href={links.patientForms} className="mt-5">Open English form</Button>
            </div>
            <div className="rounded-lg border border-dashed border-grey-400 bg-warm/60 p-6">
              <p className="eyebrow">Español</p>
              <h2 className="mt-2 text-xl">Formulario para pacientes nuevos</h2>
              <Button href={links.patientForms} className="mt-5">Abrir formulario</Button>
            </div>
          </div>
          <p className="mt-4 text-xs text-grey-600"><strong className="text-ink-900">Placeholder:</strong> the live site links both buttons to a Weave online form. Replace with the practice&apos;s real English and Spanish intake forms once they sign.</p>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
