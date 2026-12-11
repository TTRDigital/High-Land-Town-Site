import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InsuranceWall } from "@/components/InsuranceWall";
import { insurers } from "@/lib/data";

export function Insurance() {
  return (
    <section className="section on-dark bg-slate-900" id="insurance" aria-labelledby="insurance-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-3">Insurance &amp; financing</p>
            <h2 id="insurance-title" className="text-[1.75rem] sm:text-[2.25rem]">We work with {insurers.length} PPO dental plans</h2>
            <p className="lead mt-4">Our coordinators verify benefits, share estimates before treatment and submit claims on your behalf. No insurance? You&apos;ll get transparent fees and flexible ways to pay.</p>
            <Link href="/patient-resources/financial-options/" className="link-underline mt-6 text-white hover:text-lime-300">Financial options <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
          <div className="lg:col-span-8"><InsuranceWall /></div>
        </div>
      </div>
    </section>
  );
}
