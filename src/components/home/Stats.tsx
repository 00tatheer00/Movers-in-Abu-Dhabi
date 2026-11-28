"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import { stagger, item } from "@/components/ui/Reveal";

export default function Stats() {
  const { t } = useLocale();
  return (
    <section className="px-4 pt-5 lg:px-8 lg:pt-8">
      <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {t.stats.map((s) => (
          <motion.li key={s.label} variants={item} className="rounded-3xl border border-line bg-surface p-4 shadow-soft sm:p-6">
            <div className="flex items-baseline gap-1.5">
              <span className="text-gradient text-3xl font-extrabold tracking-tight sm:text-4xl">{s.value}</span>
              <span className="text-sm font-bold text-ink">{s.suffix}</span>
            </div>
            <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

export function Marquee() {
  const { t } = useLocale();
  const row = [...t.marquee, ...t.marquee];
  return (
    <div className="relative mt-10 overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-3">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink-soft">
            <span className="bg-brand-gradient size-2 rounded-full" />
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
