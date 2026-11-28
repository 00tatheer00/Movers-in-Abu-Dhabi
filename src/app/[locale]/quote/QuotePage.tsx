"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import QuoteWizard from "@/components/quote/QuoteWizard";

export default function QuotePage() {
  const { t } = useLocale();
  return (
    <div className="container-x pt-6 pb-10 lg:pt-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-6 max-w-6xl">
        <h1 className="text-[30px] leading-tight font-bold tracking-[-0.025em] text-ink sm:text-[42px]">{t.quote.title}</h1>
        <p className="mt-2 text-muted">{t.quote.subtitle}</p>
      </motion.div>
      <QuoteWizard />
    </div>
  );
}
