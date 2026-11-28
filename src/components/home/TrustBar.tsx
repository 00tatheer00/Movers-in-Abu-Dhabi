"use client";
import { BadgeCheck, Map, ShieldCheck, Users } from "lucide-react";
import { useLocale } from "@/components/providers";

const icons = [BadgeCheck, Users, ShieldCheck, Map];

export default function TrustBar() {
  const { t } = useLocale();
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-x py-6 lg:py-8"><ul className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-line lg:rtl:divide-x-reverse">
        {t.trust.map((x, i) => {
          const Icon = icons[i];
          return (
            <li key={x.title} className={`flex items-start gap-3 ${i > 0 ? "lg:ps-6" : ""}`}>
              <Icon className="mt-0.5 size-5 shrink-0 text-navy dark:text-white" strokeWidth={1.8} />
              <div>
                <p className="text-sm font-semibold text-ink">{x.title}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted">{x.desc}</p>
              </div>
            </li>
          );
        })}
      </ul></div>
    </section>
  );
}
