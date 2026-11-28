"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, LayoutGrid, MapPin, MessageCircle, Truck } from "lucide-react";
import { useLocale } from "@/components/providers";
import { cn } from "@/lib/cn";

export default function BottomNav() {
  const { t, href } = useLocale();
  const path = usePathname();
  const items = [
    { p: "", label: t.nav.home, Icon: Home },
    { p: "services", label: t.nav.services, Icon: LayoutGrid },
    { p: "quote", label: t.nav.quote, Icon: Truck, center: true },
    { p: "areas", label: t.nav.areas, Icon: MapPin },
    { p: "contact", label: t.nav.contact, Icon: MessageCircle },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 px-3 pb-safe lg:hidden" aria-label="Main">
      <div className="glass relative mx-auto flex max-w-md items-end justify-between rounded-[26px] border border-line px-2 pt-2 pb-2 shadow-[0_-8px_40px_-12px_rgba(11,21,48,0.25)]">
        {items.map(({ p, label, Icon, center }) => {
          const active = path === href(p);
          if (center)
            return (
              <Link key={p} href={href(p)} className="relative -mt-8 flex w-[20%] flex-col items-center gap-1">
                <motion.span whileTap={{ scale: 0.88 }} className="bg-brand-gradient grid size-[60px] place-items-center rounded-[22px] text-white shadow-[0_14px_30px_-8px_rgba(255,122,47,0.7)] ring-4 ring-bg">
                  <Icon className="size-6" strokeWidth={2.3} />
                </motion.span>
                <span className={cn("text-[11px] font-bold", active ? "text-brand" : "text-ink-soft")}>{label}</span>
              </Link>
            );
          return (
            <Link key={p} href={href(p)} className="relative flex w-[20%] flex-col items-center gap-1 py-1">
              {active && <motion.span layoutId="tab-dot" className="absolute inset-x-2 -top-0.5 bottom-0 rounded-2xl bg-brand/10" transition={{ type: "spring", bounce: 0.3, duration: 0.5 }} />}
              <motion.span whileTap={{ scale: 0.8 }} className="relative">
                <Icon className={cn("size-[22px] transition-colors", active ? "text-brand" : "text-muted")} strokeWidth={active ? 2.4 : 2} />
              </motion.span>
              <span className={cn("relative text-[11px] font-semibold transition-colors", active ? "text-brand" : "text-muted")}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
