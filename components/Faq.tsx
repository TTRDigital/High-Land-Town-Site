import { Plus } from "lucide-react";
import type { Faq } from "@/lib/data";

/** No-JS accordion using <details>, thin dividers. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-grey-300/80 border-y border-grey-300/80">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-[1.05rem] text-ink-900 marker:content-none">
            <span>{f.q}</span>
            <Plus className="faq-icon h-4 w-4 shrink-0 text-grey-600 transition" aria-hidden="true" />
          </summary>
          <p className="pb-6 text-[0.95rem] text-grey-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
