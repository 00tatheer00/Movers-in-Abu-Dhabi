"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Search, Truck } from "lucide-react";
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
        <form onSubmit={(e) => { e.preventDefault(); if (id.trim()) setShown(id.trim().toUpperCase()); }} className="mt-6 flex gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur">
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder={t.track.placeholder} className="min-w-0 flex-1 bg-transparent px-4 text-[16px] font-semibold text-white outline-none placeholder:text-white/45" />
          <motion.button whileTap={{ scale: 0.94 }} className="bg-brand-gradient flex h-12 items-center gap-2 rounded-full px-5 font-bold text-white">
            <Search className="size-4" /> {t.track.button}
          </motion.button>
        </form>
      </PageHero>
      <section className="mx-auto max-w-2xl px-4 py-10">
        <AnimatePresence mode="wait">
          {shown && (
            <motion.div key={shown} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-[30px] border border-line bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-ink" dir="ltr">#{shown}</span>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">{t.track.statuses[current]}</span>
              </div>
              <p className="mt-1 text-xs text-muted">{t.track.demo}</p>
              <ol className="relative mt-6 space-y-6">
                <span className="absolute start-[19px] top-2 bottom-2 w-0.5 bg-line" />
                <motion.span className="bg-brand-gradient absolute start-[19px] top-2 w-0.5 origin-top" initial={{ height: 0 }} animate={{ height: `${(current / (t.track.statuses.length - 1)) * 92}%` }} transition={{ duration: 1.2, ease: "easeInOut" }} />
                {t.track.statuses.map((s, i) => (
                  <motion.li key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15 }} className="relative flex items-center gap-4">
                    <span className={cn("relative z-10 grid size-10 place-items-center rounded-full ring-4 ring-surface", i < current ? "bg-teal text-white" : i === current ? "bg-brand-gradient text-white" : "bg-bg-soft text-muted")}>
                      {i < current ? <Check className="size-4" strokeWidth={3} /> : i === current ? <Truck className="size-4" /> : <span className="size-2 rounded-full bg-current" />}
                      {i === current && <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />}
                    </span>
                    <span className={cn("font-semibold", i <= current ? "text-ink" : "text-muted")}>{s}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
