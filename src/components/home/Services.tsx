"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";
import { serviceIcons } from "./serviceIcons";

export function ServiceCard({ s, className = "" }: { s: { id: string; title: string; desc: string; price: number }; className?: string }) {
  const { t, href } = useLocale();
  const Icon = serviceIcons[s.id];
  return (
    <motion.div variants={item} className={className}>
      <Link href={`${href("quote")}?type=${s.id}`} className="group flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-[border-color,box-shadow] hover:border-ink/20 hover:shadow-soft">
        <span className="grid size-11 place-items-center rounded-lg bg-navy/[0.06] text-navy dark:bg-white/10 dark:text-white">
          <Icon className="size-[22px]" strokeWidth={1.8} />
        </span>
        <h3 className="mt-5 text-[17px] font-semibold text-ink">{s.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="text-[13px] text-muted">
            {t.services.from} <b className="font-semibold text-ink tabular-nums">{s.price.toLocaleString()} {t.services.currency}</b>
          </span>
          <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
}

export default function Services() {
  const { t, href } = useLocale();
  return (
    <section className="py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <Link href={href("services")} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand">
            {t.services.viewAll} <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {t.services.items.map((s) => <ServiceCard key={s.id} s={s} />)}
        </motion.div>
      </div>
    </section>
  );
}
