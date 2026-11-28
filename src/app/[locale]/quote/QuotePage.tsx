"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import QuoteWizard from "@/components/quote/QuoteWizard";

export default function QuotePage() {
  const { t } = useLocale();
  return (
    <div className="px-4 pt-4 pb-10 lg:px-8 lg:pt-10">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-6 max-w-6xl">
        <h1 className="text-[30px] leading-tight font-extrabold tracking-tight text-ink sm:text-5xl">{t.quote.title}</h1>
        <p className="mt-2 text-muted">{t.quote.subtitle}</p>
      </motion.div>
      <QuoteWizard />
    </div>
  );
}
