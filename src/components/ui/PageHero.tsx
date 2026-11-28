"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import Skyline from "./Skyline";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  const { t, href } = useLocale();
  return (
    <section className="hero-sky grain relative overflow-hidden pt-28 pb-24 text-white lg:pt-40 lg:pb-36">
      <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-40 lg:h-28" />
      <div className="container-x relative">
        <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 text-sm text-white/50" aria-label="Breadcrumb">
          <Link href={href()} className="hover:text-white">{t.nav.home}</Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" />
          <span className="text-brand">{title.split(/[,.،]/)[0]}</span>
        </motion.nav>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="font-display mt-5 max-w-3xl text-[38px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[60px]">
          {title}
        </motion.h1>
        {subtitle && <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }} className="mt-5 max-w-2xl text-[16px] leading-relaxed text-white/65 sm:text-lg">{subtitle}</motion.p>}
        {children && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }}>{children}</motion.div>}
      </div>
    </section>
  );
}
