"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import { serviceIcons, serviceTints } from "@/components/home/serviceIcons";
import HowItWorks from "@/components/home/HowItWorks";
import CtaBand from "@/components/home/CtaBand";

export default function ServicesPage() {
  const { t, href } = useLocale();
  return (
    <>
      <PageHero title={t.services.title} subtitle={t.services.subtitle} />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 lg:gap-6 lg:px-8 lg:py-16">
        {t.services.items.map((s, i) => {
          const Icon = serviceIcons[s.id];
          return (
            <motion.article
              key={s.id}
              id={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[30px] border border-line bg-surface p-6 shadow-soft sm:p-8"
            >
              <div className={`pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-gradient-to-br ${serviceTints[s.id]} opacity-10 blur-3xl transition-opacity group-hover:opacity-20`} />
              <div className="flex items-start justify-between gap-4">
                <span className={`grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${serviceTints[s.id]} text-white shadow-lg transition-transform group-hover:-rotate-6`}>
                  <Icon className="size-7" />
                </span>
                <span className="rounded-full bg-bg-soft px-3 py-1.5 text-xs text-muted">
                  {t.services.from} <b className="text-sm text-ink">{s.price.toLocaleString()}</b> {t.services.currency}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-ink sm:text-2xl">{s.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                    <span className="grid size-5 place-items-center rounded-full bg-teal/15 text-teal"><Check className="size-3" strokeWidth={3} /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={`${href("quote")}?type=${s.id}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-bg transition active:scale-95 group-hover:bg-brand group-hover:text-white">
                {t.services.book}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </motion.article>
          );
        })}
      </section>
      <HowItWorks />
      <CtaBand />
    </>
  );
}
