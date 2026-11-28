"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Search } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import { cn } from "@/lib/cn";

// UI preview only — connect to Supabase `bookings` table later.
export default function TrackPage() {
  const { t } = useLocale();
  const [id, setId] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  const current = 3;
  return (
    <>
      <PageHero title={t.track.title} subtitle={t.track.subtitle}>
        <form onSubmit={(e) => { e.preventDefault(); if (id.trim()) setShown(id.trim().toUpperCase()); }} className="mt-8 flex max-w-lg gap-2">
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder={t.track.placeholder} className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3.5 text-[16px] text-ink outline-none focus:border-navy dark:focus:border-white/40" />
          <button className="flex h-12 items-center gap-2 rounded-lg bg-navy px-5 font-semibold text-white hover:bg-navy-2">
            <Search className="size-4" /> {t.track.button}
          </button>
        </form>
      </PageHero>
      <section className="container-x max-w-2xl py-12">
        <AnimatePresence mode="wait">
          {shown && (
            <motion.div key={shown} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-line bg-surface p-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-lg font-bold text-ink" dir="ltr">#{shown}</span>
                <span className="rounded-md bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{t.track.statuses[current]}</span>
              </div>
              <ol className="mt-6 space-y-0">
                {t.track.statuses.map((s, i) => (
                  <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < t.track.statuses.length - 1 && <span className={cn("absolute start-[11px] top-6 bottom-0 w-px", i < current ? "bg-teal" : "bg-line")} />}
                    <span className={cn("relative z-10 grid size-6 shrink-0 place-items-center rounded-full border-2", i < current ? "border-teal bg-teal text-white" : i === current ? "border-brand bg-surface" : "border-line bg-surface")}>
                      {i < current ? <Check className="size-3" strokeWidth={3} /> : i === current ? <span className="size-2 rounded-full bg-brand" /> : null}
                    </span>
                    <span className={cn("text-[15px]", i <= current ? "font-semibold text-ink" : "text-muted")}>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-line pt-4 text-xs text-muted">{t.track.demo}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
