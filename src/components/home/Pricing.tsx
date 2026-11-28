"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { estimate } from "@/lib/pricing";

export default function Pricing() {
  const { t, href } = useLocale();
  const p = t.pricing;
  const price = (id: string) => estimate({ type: id === "5br" ? "villa" : "apartment", size: id, from: "", to: "", floor: "lift", extras: [] });
  return (
    <section className="py-16 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
          <Reveal>
            <Link href={href("quote")} className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-navy px-6 font-semibold text-white transition-colors hover:bg-navy-2">
              {p.cta} <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            <table className="w-full text-start text-sm">
              <thead className="bg-bg-soft text-[13px] text-muted">
                <tr>
                  {p.cols.map((c, i) => (
                    <th key={c} className={`px-4 py-3 font-medium sm:px-5 ${i === 1 || i === 2 ? "hidden sm:table-cell" : ""} ${i === 3 ? "text-end" : "text-start"}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {p.rows.map((r) => {
                  const [lo, hi] = price(r.id);
                  return (
                    <tr key={r.id} className="transition-colors hover:bg-surface-2">
                      <td className="px-4 py-4 sm:px-5">
                        <span className="font-semibold text-ink">{r.size}</span>
                        <span className="mt-0.5 block text-xs text-muted sm:hidden">{r.crew} · {r.time}</span>
                      </td>
                      <td className="hidden px-5 py-4 text-ink-soft sm:table-cell">{r.crew}</td>
                      <td className="hidden px-5 py-4 text-ink-soft sm:table-cell">{r.time}</td>
                      <td className="px-4 py-4 text-end font-semibold text-ink tabular-nums sm:px-5" dir="ltr">
                        {lo.toLocaleString()} – {hi.toLocaleString()} <span className="text-xs font-medium text-muted">{t.common.aed}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-muted">{p.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
