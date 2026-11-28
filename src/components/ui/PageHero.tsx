"use client";
import { motion } from "framer-motion";

export default function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="px-3 pt-1 lg:px-8 lg:pt-2">
      <div className="bg-navy-gradient relative mx-auto max-w-7xl overflow-hidden rounded-[32px] px-6 py-10 sm:px-10 lg:rounded-[44px] lg:px-14 lg:py-16">
        <div className="pointer-events-none absolute -bottom-32 -end-10 h-72 w-96 rounded-full bg-[#ff7a2f]/35 blur-[100px]" />
        <div className="grid-dots pointer-events-none absolute inset-0 opacity-30 [--line:rgba(255,255,255,0.1)]" />
        <div className="relative max-w-2xl">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="text-[32px] leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="mt-3 text-[15px] leading-relaxed text-white/70 sm:text-lg">
              {subtitle}
            </motion.p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
