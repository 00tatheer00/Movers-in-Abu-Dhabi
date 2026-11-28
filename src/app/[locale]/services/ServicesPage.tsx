"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import { stagger, item } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/home/serviceIcons";
import Pricing from "@/components/home/Pricing";
import HowItWorks from "@/components/home/HowItWorks";
import CtaBand from "@/components/home/CtaBand";

export default function ServicesPage() {
  const { t, href } = useLocale();
  return (
    <>
      <PageHero title={t.services.title} subtitle={t.services.subtitle} />
      <section className="py-12 lg:py-20">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} className="container-x grid gap-4 md:grid-cols-2">
          {t.services.items.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <motion.article key={s.id} id={s.id} variants={item} className="flex flex-col rounded-xl border border-line bg-surface p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-lg bg-navy/[0.06] text-navy dark:bg-white/10 dark:text-white">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <span className="text-end text-[13px] text-muted">
                    {t.services.from}
                    <b className="block text-lg font-bold text-ink tabular-nums">{s.price.toLocaleString()} {t.services.currency}</b>
                  </span>
                </div>
                <h2 className="mt-5 text-xl font-bold tracking-tight text-ink">{s.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.desc}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <Check className="size-4 shrink-0 text-teal" strokeWidth={2.6} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={`${href("quote")}?type=${s.id}`} className="mt-7 inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-navy hover:bg-navy hover:text-white">
                  {t.services.book}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </section>
      <HowItWorks />
      <Pricing />
      <CtaBand />
    </>
  );
}
