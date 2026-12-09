import Image from "next/image";
import { insurers, paymentNotes } from "@/lib/data";

/** Logo wall. The practice's logos are white-on-transparent, so they sit on the dark slate. */
export function InsuranceWall({ compact = false }: { compact?: boolean }) {
  const withLogo = insurers.filter((i) => i.logo);
  const textOnly = insurers.filter((i) => !i.logo);
  return (
    <div>
      <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
        {withLogo.map((i) => (
          <li key={i.name} className="flex h-12 items-center justify-center">
            <Image src={i.logo!} alt={i.name} width={160} height={48} className="max-h-8 w-auto object-contain opacity-90" />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-white/70">Also accepted: {textOnly.map((i) => i.name).join(", ")}.</p>
      {!compact && (
        <ul className="mt-8 grid gap-6 border-t border-white/15 pt-8 text-sm text-white/80 sm:grid-cols-3">
          <li><strong className="block text-white">HSA / FSA accepted</strong>Receipts provided for employer reimbursement.</li>
          <li><strong className="block text-white">CareCredit® financing</strong>For larger cases, plus cash and all major credit cards.</li>
          <li><strong className="block text-white">{paymentNotes.notAccepted}</strong>Estimates are shared before treatment.</li>
        </ul>
      )}
    </div>
  );
}
