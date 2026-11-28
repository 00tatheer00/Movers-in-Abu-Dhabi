"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";
import { serviceIcons, serviceTints } from "./serviceIcons";

export function ServiceCard({ s, className = "" }: { s: { id: string; title: string; desc: string; price: number }; className?: string }) {
  const { t, href } = useLocale();
  const Icon = serviceIcons[s.id];
  return (
    <motion.div variants={item} whileTap={{ scale: 0.97 }} className={className}>
      <Link href={`${href("quote")}?type=${s.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 sm:p-6">
        <div className={`pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-gradient-to-br ${serviceTints[s.id]} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`} />
        <span className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${serviceTints[s.id]} text-white shadow-lg`}>
          <Icon className="size-6" />
        </span>
        <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-muted">
            {t.services.from} <b className="text-base font-extrabold text-ink">{s.price.toLocaleString()}</b> {t.services.currency}
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-bg-soft text-ink transition-colors group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Services() {
  const { t, href } = useLocale();
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <Link href={href("services")} className="hidden shrink-0 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-bold text-ink hover:border-brand/40 sm:inline-flex">
            {t.services.viewAll}
          </Link>
        </div>
      </div>
      {/* swipeable on mobile, grid on desktop */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="no-scrollbar mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4 lg:gap-5 lg:px-8"
      >
        {t.services.items.map((s) => (
          <ServiceCard key={s.id} s={s} className="w-[78%] shrink-0 snap-start sm:w-auto" />
        ))}
      </motion.div>
    </section>
  );
}
