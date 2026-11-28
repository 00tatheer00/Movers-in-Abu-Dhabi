"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { areas } from "@/lib/areas";

export function AreaChips({ zone, limit }: { zone: "city" | "uae"; limit?: number }) {
  const { locale, href } = useLocale();
  const list = areas.filter((a) => a.zone === zone).slice(0, limit);
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((a, i) => (
        <motion.div key={a.id} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03, type: "spring", stiffness: 300, damping: 20 }}>
          <Link href={`${href("quote")}?to=${a.id}`} className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink-soft transition active:scale-95 hover:border-brand/40 hover:text-brand">
            {zone === "city" ? <MapPin className="size-3.5 text-brand" /> : <Navigation className="size-3.5 text-teal" />}
            {a[locale]}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export default function AreasPreview() {
  const { t } = useLocale();
  return (
    <section className="px-4 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={t.areas.eyebrow} title={t.areas.title} subtitle={t.areas.subtitle} />
          <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-muted">{t.areas.city}</h3>
          <div className="mt-3"><AreaChips zone="city" limit={12} /></div>
          <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-muted">{t.areas.uae}</h3>
          <div className="mt-3"><AreaChips zone="uae" /></div>
        </div>
        <MapCard />
      </div>
    </section>
  );
}

/** Stylised animated route map (pure SVG, no API key needed). */
export function MapCard() {
  const { t } = useLocale();
  const dots = [
    { x: 118, y: 250, l: t.dir === "rtl" ? "أبوظبي" : "Abu Dhabi", main: true },
    { x: 262, y: 118, l: t.dir === "rtl" ? "دبي" : "Dubai" },
    { x: 330, y: 92, l: t.dir === "rtl" ? "الشارقة" : "Sharjah" },
    { x: 318, y: 262, l: t.dir === "rtl" ? "العين" : "Al Ain" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="bg-navy-gradient relative overflow-hidden rounded-[32px] p-4 shadow-soft">
      <svg viewBox="0 0 420 340" className="w-full" style={{ direction: "ltr" }}>
        <defs>
          <linearGradient id="route" x1="0" x2="1">
            <stop offset="0" stopColor="#ff7a2f" />
            <stop offset="1" stopColor="#ffb340" />
          </linearGradient>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="rgba(255,255,255,0.12)" />
          </pattern>
        </defs>
        <rect width="420" height="340" fill="url(#dots)" />
        {/* coastline */}
        <path d="M0 300 C60 290 80 260 120 250 S200 200 240 140 S320 70 420 40" fill="none" stroke="rgba(120,170,255,0.35)" strokeWidth="18" strokeLinecap="round" />
        {dots.slice(1).map((d, i) => (
          <motion.path
            key={d.l}
            d={`M118 250 Q ${(118 + d.x) / 2 + (i - 1) * 20} ${(250 + d.y) / 2 - 50} ${d.x} ${d.y}`}
            fill="none"
            stroke="url(#route)"
            strokeWidth="3"
            strokeDasharray="6 7"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
          />
        ))}
        {dots.map((d, i) => (
          <g key={d.l}>
            {d.main && <circle cx={d.x} cy={d.y} r="22" fill="#ff7a2f" opacity="0.2"><animate attributeName="r" values="12;30;12" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values=".35;0;.35" dur="2.4s" repeatCount="indefinite" /></circle>}
            <motion.circle cx={d.x} cy={d.y} r={d.main ? 9 : 6} fill={d.main ? "#ff7a2f" : "#ffffff"} stroke={d.main ? "#fff" : "#ffb340"} strokeWidth="3" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.2, type: "spring" }} />
            <text x={d.x + 14} y={d.y + 5} fill="#fff" fontSize={d.main ? 16 : 13} fontWeight={d.main ? 800 : 600} fontFamily="inherit">{d.l}</text>
          </g>
        ))}
      </svg>
      <div className="glass absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl p-3">
        <span className="bg-brand-gradient grid size-10 shrink-0 place-items-center rounded-xl text-white"><Navigation className="size-5" /></span>
        <p className="text-sm font-semibold text-ink">{t.areas.cta}</p>
      </div>
    </motion.div>
  );
}
