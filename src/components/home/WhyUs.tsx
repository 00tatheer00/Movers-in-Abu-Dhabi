"use client";
import { motion } from "framer-motion";
import { Check, Clock3, HeartHandshake, ReceiptText, UserRound } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

const icons = [HeartHandshake, Clock3, ReceiptText, UserRound];

export default function WhyUs() {
  const { t } = useLocale();
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {/* standards checklist — dark card */}
        <motion.div initial={{ opacity: 0, y: 30 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-[32px] bg-navy p-8 text-white sm:p-10">
          <div className="pointer-events-none absolute -bottom-24 -end-24 hidden size-72 lg:block rounded-full bg-brand/20 blur-[90px]" />
          <div className="relative">
            <SectionHeading eyebrow={t.standards.eyebrow} title={t.standards.title} subtitle={t.standards.subtitle} light />
            <motion.ul variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true }} className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.standards.items.map((s) => (
                <motion.li key={s} data-reveal variants={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[14.5px] text-white/85">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-navy"><Check className="size-3" strokeWidth={3.2} /></span>
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
        {/* why us */}
        <div className="flex flex-col rounded-[32px] border border-line bg-surface p-8 sm:p-10">
          <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} />
          <motion.div variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true }} className="mt-8 grid flex-1 gap-6 sm:grid-cols-2">
            {t.why.items.map((w, i) => {
              const Icon = icons[i];
              return (
                <motion.div key={w.title} data-reveal variants={item}>
                  <Icon className="size-6 text-[#b9741a] dark:text-brand" strokeWidth={1.8} />
                  <h3 className="font-display mt-3 text-[18px] font-semibold text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
