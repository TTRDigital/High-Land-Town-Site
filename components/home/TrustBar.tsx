import { Star, ShieldCheck, Users, Clock } from "lucide-react";
import { practice, insurers } from "@/lib/data";

export function TrustBar() {
  const items = [
    { Icon: Star, title: `${practice.rating.value}-star rated`, text: `${practice.rating.count}+ patient reviews` },
    { Icon: ShieldCheck, title: `${insurers.length} PPO plans`, text: "Benefits verified before treatment" },
    { Icon: Users, title: "Four providers", text: "General dentists and an endodontist" },
    { Icon: Clock, title: "Open until 6 p.m.", text: "Monday through Thursday" },
  ];
  return (
    <div className="border-b border-line bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
        {items.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 py-4 lg:justify-center">
            <span className="rounded-full bg-leaf-100 p-2 text-leaf-700" aria-hidden="true"><Icon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold text-navy-900">{title}</p>
              <p className="text-xs text-ink-500">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
