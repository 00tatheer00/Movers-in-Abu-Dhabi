"use client";
import { motion } from "framer-motion";
import { BadgeCheck, Map, ShieldCheck, Users } from "lucide-react";
import { useLocale } from "@/components/providers";
import { stagger, item } from "@/components/ui/Reveal";

const icons = [BadgeCheck, Users, ShieldCheck, Map];

export default function TrustBar() {
  const { t } = useLocale();
  return (
    <section className="pt-14 lg:pt-20">
      <motion.ul variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true }} className="container-x grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {t.trust.map((x, i) => {
          const Icon = icons[i];
          return (
            <motion.li key={x.title} data-reveal variants={item} className="flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-[#b9741a] dark:text-brand"><Icon className="size-5" strokeWidth={1.8} /></span>
              <div>
                <p className="font-display text-[16px] font-semibold text-ink">{x.title}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted">{x.desc}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
