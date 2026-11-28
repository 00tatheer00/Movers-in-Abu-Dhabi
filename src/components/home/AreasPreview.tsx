"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { areas } from "@/lib/areas";

export function AreaChips({ zone, limit }: { zone: "city" | "uae"; limit?: number }) {
  const { locale, href } = useLocale();
  const list = areas.filter((a) => a.zone === zone).slice(0, limit);
  return (
    <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
      {list.map((a) => (
        <li key={a.id} className="border-b border-line">
          <Link href={`${href("quote")}?to=${a.id}`} className="group flex items-center justify-between py-3 text-[15px] text-ink-soft transition-colors hover:text-ink">
            <span>{a[locale]}</span>
            {a.km ? <span className="text-xs text-muted tabular-nums">{a.km} km</span> : <ArrowRight className="size-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100 rtl:rotate-180" />}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function AreasPreview() {
  const { t } = useLocale();
  return (
    <section className="border-t border-line bg-surface py-16 lg:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={t.areas.eyebrow} title={t.areas.title} subtitle={t.areas.subtitle} />
          <Reveal className="mt-8"><MapCard /></Reveal>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">{t.areas.city}</h3>
          <div className="mt-2"><AreaChips zone="city" /></div>
          <h3 className="mt-10 text-sm font-semibold text-ink">{t.areas.uae}</h3>
          <div className="mt-2"><AreaChips zone="uae" /></div>
        </div>
      </div>
    </section>
  );
}

/** Simple schematic route map (SVG). */
export function MapCard() {
  const { t } = useLocale();
  const ar = t.dir === "rtl";
  const dots = [
    { x: 110, y: 230, l: ar ? "أبوظبي" : "Abu Dhabi", main: true },
    { x: 262, y: 108, l: ar ? "دبي" : "Dubai" },
    { x: 332, y: 80, l: ar ? "الشارقة" : "Sharjah" },
    { x: 318, y: 250, l: ar ? "العين" : "Al Ain" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg-soft">
      <svg viewBox="0 0 420 300" className="w-full" style={{ direction: "ltr" }} role="img" aria-label={t.areas.uae}>
        <path d="M0 280 C60 270 80 240 115 232 S200 185 240 130 S320 60 420 30" fill="none" stroke="currentColor" className="text-line" strokeWidth="14" strokeLinecap="round" />
        {dots.slice(1).map((d) => (
          <path key={d.l} d={`M110 230 L ${d.x} ${d.y}`} fill="none" stroke="currentColor" className="text-navy dark:text-white/70" strokeWidth="1.5" strokeDasharray="4 5" />
        ))}
        {dots.map((d) => (
          <g key={d.l}>
            <circle cx={d.x} cy={d.y} r={d.main ? 7 : 5} fill={d.main ? "#e2581d" : "var(--surface)"} stroke={d.main ? "#e2581d" : "currentColor"} className="text-navy dark:text-white" strokeWidth="2" />
            <text x={d.x + 12} y={d.y + 4} fontSize={d.main ? 14 : 12.5} fontWeight={d.main ? 700 : 500} fill="currentColor" className="text-ink">{d.l}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
