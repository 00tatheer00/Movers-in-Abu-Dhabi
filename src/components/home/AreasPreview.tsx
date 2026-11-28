"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { areas } from "@/lib/areas";

export function AreaChips({ zone, limit }: { zone: "city" | "uae"; limit?: number }) {
  const { locale, href } = useLocale();
  const list = areas.filter((a) => a.zone === zone).slice(0, limit);
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((a, i) => (
        <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.025, duration: 0.5 }}>
          <Link href={`${href("quote")}?to=${a.id}`} className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-[14px] font-medium text-ink-soft transition-all hover:border-navy hover:bg-navy hover:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-navy">
            {a[locale]}
            {a.km && <span className="text-xs text-muted group-hover:text-white/60">· {a.km} km</span>}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export default function AreasPreview() {
  const { t } = useLocale();
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={t.areas.eyebrow} title={t.areas.title} subtitle={t.areas.subtitle} />
          <h3 className="mt-10 text-[13px] font-semibold tracking-wider text-muted uppercase">{t.areas.city}</h3>
          <div className="mt-3"><AreaChips zone="city" limit={12} /></div>
          <h3 className="mt-8 text-[13px] font-semibold tracking-wider text-muted uppercase">{t.areas.uae}</h3>
          <div className="mt-3"><AreaChips zone="uae" /></div>
        </div>
        <Reveal><MapCard /></Reveal>
      </div>
    </section>
  );
}

/** Night map of the UAE routes, drawn in SVG. */
export function MapCard() {
  const { t, href } = useLocale();
  const ar = t.dir === "rtl";
  const hub = { x: 150, y: 300 };
  const dots = [
    { x: 262, y: 150, l: ar ? "دبي" : "Dubai", km: "140" },
    { x: 300, y: 96, l: ar ? "الشارقة" : "Sharjah", km: "170" },
    { x: 300, y: 262, l: ar ? "العين" : "Al Ain", km: "160" },
    { x: 34, y: 220, l: ar ? "الرويس" : "Ruwais", km: "240" },
  ];
  return (
    <div className="relative overflow-hidden rounded-[32px] bg-navy p-3 shadow-lg">
      <svg viewBox="0 0 460 480" className="w-full" style={{ direction: "ltr" }} role="img" aria-label={t.areas.uae}>
        <defs>
          <pattern id="mapgrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.05)" />
          </pattern>
          <radialGradient id="hubglow">
            <stop offset="0" stopColor="#f2a93b" stopOpacity=".5" />
            <stop offset="1" stopColor="#f2a93b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="460" height="480" fill="url(#mapgrid)" />
        {/* land mass */}
        <path d="M0 480 L0 372 C40 360 90 330 130 312 C170 290 210 250 250 200 C290 150 330 110 400 70 L460 40 L460 480Z" fill="#13284a" />
        <path d="M0 372 C40 360 90 330 130 312 C170 290 210 250 250 200 C290 150 330 110 400 70 L460 40" fill="none" stroke="#2c4a7c" strokeWidth="2" />
        <circle cx={hub.x} cy={hub.y} r="70" fill="url(#hubglow)" />
        {dots.map((d, i) => (
          <motion.path
            key={d.l}
            d={`M${hub.x} ${hub.y} Q ${(hub.x + d.x) / 2} ${Math.min(hub.y, d.y) - 50} ${d.x} ${d.y}`}
            fill="none"
            stroke="#f2a93b"
            strokeWidth="2"
            strokeDasharray="5 6"
            initial={{ pathLength: 0, opacity: 0 }}
            data-reveal whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.2 + i * 0.25, ease: "easeInOut" }}
          />
        ))}
        {dots.map((d, i) => (
          <motion.g key={d.l} initial={{ opacity: 0, scale: 0.5 }} data-reveal whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 + i * 0.2 }} style={{ transformOrigin: `${d.x}px ${d.y}px` }}>
            <circle cx={d.x} cy={d.y} r="6" fill="#0b1a33" stroke="#fff" strokeWidth="2.5" />
            <rect x={d.x + 12} y={d.y - 14} width={d.l.length * 7.5 + 50} height="26" rx="13" fill="rgba(255,255,255,0.08)" />
            <text x={d.x + 24} y={d.y + 3.5} fill="#fff" fontSize="12.5" fontWeight="600">{d.l}</text>
            <text x={d.x + 30 + d.l.length * 7} y={d.y + 3.5} fill="#f2a93b" fontSize="11">{d.km}km</text>
          </motion.g>
        ))}
        <circle cx={hub.x} cy={hub.y} r="10" fill="#f2a93b">
          <animate attributeName="r" values="10;12;10" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx={hub.x} cy={hub.y} r="4" fill="#0b1a33" />
        <text x={hub.x - 30} y={hub.y + 34} fill="#fff" fontSize="16" fontWeight="700">{ar ? "أبوظبي" : "Abu Dhabi"}</text>
      </svg>
      <Link href={href("quote")} className="group absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-navy transition-colors hover:bg-white">
        <span className="text-[14px] font-semibold">{t.areas.cta}</span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand transition-transform group-hover:rotate-45 rtl:-scale-x-100"><ArrowUpRight className="size-4" /></span>
      </Link>
    </div>
  );
}
