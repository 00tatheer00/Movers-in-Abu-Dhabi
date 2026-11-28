"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";
import { serviceIcons } from "./serviceIcons";
import { ApartmentArt, VillaArt } from "./Illustrations";
import { cn } from "@/lib/cn";

type S = { id: string; title: string; desc: string; price: number };

function Price({ s, light }: { s: S; light?: boolean }) {
  const { t } = useLocale();
  return (
    <span className={cn("text-[13px]", light ? "text-white/60" : "text-muted")}>
      {t.services.from} <b className={cn("font-display text-[17px] font-semibold tabular-nums", light ? "text-white" : "text-ink")}>{s.price.toLocaleString()}</b> {t.services.currency}
    </span>
  );
}

function Arrow({ light }: { light?: boolean }) {
  return (
    <span className={cn("grid size-10 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-navy rtl:-scale-x-100", light ? "bg-white/10 text-white" : "bg-bg-soft text-ink")}>
      <ArrowUpRight className="size-[18px]" />
    </span>
  );
}

export function FeatureCard({ s, dark, art, wide }: { s: S; dark?: boolean; art: React.ReactNode; wide?: boolean }) {
  const { href } = useLocale();
  return (
    <motion.div data-reveal variants={item} className="h-full">
      <Link href={`${href("quote")}?type=${s.id}`} className={cn("group relative flex h-full overflow-hidden rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8", wide ? "flex-col sm:flex-row sm:items-center sm:gap-6" : "flex-col", dark ? "bg-navy text-white" : "border border-line bg-surface text-ink")}>
        <div className={cn("flex flex-col", wide && "sm:w-1/2 sm:self-stretch")}>
          <h3 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
          <p className={cn("mt-2 max-w-sm text-[15px] leading-relaxed", dark ? "text-white/65" : "text-muted")}>{s.desc}</p>
          {wide && <div className="mt-auto hidden items-center justify-between pt-6 sm:flex"><Price s={s} light={dark} /><Arrow light={dark} /></div>}
        </div>
        <div className={cn("my-4 flex flex-1 items-end transition-transform duration-700 group-hover:scale-[1.03]", dark ? "text-white" : "text-navy")}>{art}</div>
        <div className={cn("flex items-center justify-between", wide && "sm:hidden")}>
          <Price s={s} light={dark} />
          <Arrow light={dark} />
        </div>
      </Link>
    </motion.div>
  );
}

export function ServiceCard({ s, className = "" }: { s: S; className?: string }) {
  const { href } = useLocale();
  const Icon = serviceIcons[s.id];
  return (
    <motion.div data-reveal variants={item} className={className}>
      <Link href={`${href("quote")}?type=${s.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft">
        <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-[#b9741a] transition-colors duration-500 group-hover:bg-brand group-hover:text-navy dark:text-brand">
          <Icon className="size-[22px]" strokeWidth={1.9} />
        </span>
        <h3 className="font-display mt-6 text-[18px] font-semibold tracking-tight text-ink">{s.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
        <div className="mt-6 flex items-center justify-between">
          <Price s={s} />
          <Arrow />
        </div>
      </Link>
    </motion.div>
  );
}

export default function Services() {
  const { t, href } = useLocale();
  const [apt, villa, ...rest] = t.services.items;
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <Link href={href("services")} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 sm:self-auto">
            {t.services.viewAll} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </div>
        <motion.div variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true, margin: "-60px" }} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2 lg:row-span-2"><FeatureCard s={apt} dark art={<ApartmentArt className="mx-auto w-full max-h-[380px]" />} /></div>
          {rest.slice(0, 4).map((s) => <ServiceCard key={s.id} s={s} />)}
          <div className="md:col-span-2"><FeatureCard s={villa} wide art={<VillaArt className="mx-auto h-full max-h-[200px] w-full" />} /></div>
          {rest.slice(4).map((s) => <ServiceCard key={s.id} s={s} />)}
        </motion.div>
      </div>
    </section>
  );
}
