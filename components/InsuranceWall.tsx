import Image from "next/image";
import { CreditCard, Wallet, Ban } from "lucide-react";
import { insurers, paymentNotes } from "@/lib/data";

export function InsuranceWall({ compact = false }: { compact?: boolean }) {
  const withLogo = insurers.filter((i) => i.logo);
  const textOnly = insurers.filter((i) => !i.logo);
  return (
    <div>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {withLogo.map((i) => (
          <li key={i.name} className="flex h-16 items-center justify-center rounded-xl bg-harbor-700 px-3">
            <Image src={i.logo!} alt={i.name} width={160} height={48} className="max-h-9 w-auto object-contain" />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-500">Also accepted: {textOnly.map((i) => i.name).join(", ")}.</p>
      {!compact && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card"><Wallet className="mt-0.5 h-5 w-5 text-leaf-600" aria-hidden="true" /><span className="text-sm"><strong>HSA / FSA accepted.</strong> Receipts provided for employer reimbursement.</span></li>
          <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card"><CreditCard className="mt-0.5 h-5 w-5 text-leaf-600" aria-hidden="true" /><span className="text-sm"><strong>CareCredit financing</strong> for larger cases, plus cash and all major credit cards.</span></li>
          <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card"><Ban className="mt-0.5 h-5 w-5 text-ink-500" aria-hidden="true" /><span className="text-sm"><strong>{paymentNotes.notAccepted}.</strong> Estimates shared before treatment.</span></li>
        </ul>
      )}
    </div>
  );
}
