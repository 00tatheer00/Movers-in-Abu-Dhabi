"use client";
import { motion } from "framer-motion";
import { ClipboardList, CalendarCheck, Sparkles } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = [ClipboardList, CalendarCheck, Sparkles];

export default function HowItWorks() {
  const { t } = useLocale();
  return (
    <section className="px-4 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} center />
        <div className="relative mt-10 grid gap-4 lg:grid-cols-3 lg:gap-6">
          <div className="absolute inset-x-[16%] top-12 hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--brand)_0_8px,transparent_8px_16px)] opacity-40 lg:block" />
          {t.how.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-4 rounded-[28px] border border-line bg-surface p-5 shadow-soft lg:flex-col lg:items-center lg:p-8 lg:text-center"
              >
                <div className="relative shrink-0">
                  <span className="bg-brand-gradient grid size-14 place-items-center rounded-2xl text-white shadow-[0_10px_24px_-8px_rgba(255,122,47,0.7)] lg:size-16">
                    <Icon className="size-7" />
                  </span>
                  <span className="absolute -end-2 -top-2 grid size-6 place-items-center rounded-full bg-ink text-xs font-bold text-bg ring-4 ring-surface">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
