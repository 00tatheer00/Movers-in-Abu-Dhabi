"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Faq() {
  const { t } = useLocale();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="border-t border-line bg-surface py-16 lg:py-24">
      <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div className="border-t border-line">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-start" aria-expanded={isOpen}>
                  <span className="text-[16px] font-semibold text-ink">{f.q}</span>
                  <Plus className={`size-5 shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
