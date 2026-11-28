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
      <section className="py-16 lg:py-24">
        <motion.div variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true, margin: "-40px" }} className="container-x grid gap-4 md:grid-cols-2">
          {t.services.items.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <motion.article key={s.id} id={s.id} data-reveal variants={item} className="group flex flex-col rounded-[28px] border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand/15 text-[#b9741a] transition-colors duration-500 group-hover:bg-brand group-hover:text-navy dark:text-brand">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <span className="text-end text-[13px] text-muted">
                    {t.services.from}
                    <b className="font-display block text-xl font-semibold text-ink tabular-nums">{s.price.toLocaleString()} {t.services.currency}</b>
                  </span>
                </div>
                <h2 className="font-display mt-6 text-[24px] font-semibold tracking-tight text-ink">{s.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.desc}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal/15 text-teal"><Check className="size-3" strokeWidth={3} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={`${href("quote")}?type=${s.id}`} className="mt-8 inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-navy px-6 text-sm font-semibold text-white transition-colors group-hover:bg-brand group-hover:text-navy dark:bg-white dark:text-navy">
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
