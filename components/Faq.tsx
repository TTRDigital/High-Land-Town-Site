import { Plus } from "lucide-react";
import type { Faq } from "@/lib/data";

/** No-JS accordion using <details>. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-5 py-1">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left font-semibold text-navy-900 marker:content-none">
            <span>{f.q}</span>
            <Plus className="faq-icon h-5 w-5 shrink-0 text-leaf-600 transition" aria-hidden="true" />
          </summary>
          <p className="pb-5 text-ink-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
