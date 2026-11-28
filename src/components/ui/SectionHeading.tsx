"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export default function SectionHeading({ eyebrow, title, subtitle, center, light }: { eyebrow: string; title: string; subtitle?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <motion.p initial={{ opacity: 0, y: 10 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className={cn("eyebrow", light && "eyebrow-light")}>{eyebrow}</motion.p>
      <motion.h2 initial={{ opacity: 0, y: 24 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05, ease }} className={cn("font-display mt-4 text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[46px]", light ? "text-white" : "text-ink")}>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p initial={{ opacity: 0, y: 16 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.12, ease }} className={cn("mt-5 text-[16px] leading-relaxed sm:text-[17px]", light ? "text-white/65" : "text-muted")}>
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
