"use client";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import { site, waLink } from "@/config/site";
import PageHero from "@/components/ui/PageHero";
import { stagger, item } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import { submitLead } from "@/lib/pricing";
import Faq from "@/components/home/Faq";

export default function ContactPage() {
  const { t, locale } = useLocale();
  const c = t.contact;
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const cards = [
    { href: waLink(), label: c.whatsapp, value: t.nav.whatsapp, Icon: WhatsAppIcon, tint: "bg-[#25D366]", ext: true },
    { href: site.phoneHref, label: c.call, value: site.phone, Icon: Phone, tint: "bg-brand-gradient", ltr: true },
    { href: `mailto:${site.email}`, label: c.email, value: site.email, Icon: Mail, tint: "bg-navy-2" },
  ];
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.phone) return;
    await submitLead({ kind: "contact", ...f, locale });
    setSent(true);
    window.open(waLink(`${f.name} (${f.phone}):\n${f.message}`), "_blank", "noopener,noreferrer");
  };
  const input = "mt-1.5 h-14 w-full rounded-2xl border-2 border-line bg-bg px-4 text-[16px] text-ink outline-none transition-colors focus:border-brand";

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:py-16">
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-3">
          {cards.map(({ href, label, value, Icon, tint, ext, ltr }) => (
            <motion.a key={label} variants={item} whileTap={{ scale: 0.97 }} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-[26px] border border-line bg-surface p-4 shadow-soft transition hover:border-brand/30">
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl text-white ${tint}`}><Icon className="size-6" /></span>
              <span>
                <span className="block text-xs font-semibold text-muted">{label}</span>
                <span className="block text-lg font-bold text-ink" dir={ltr ? "ltr" : undefined}>{value}</span>
              </span>
            </motion.a>
          ))}
          <motion.div variants={item} className="grid grid-cols-2 gap-3">
            <div className="rounded-[26px] border border-line bg-surface p-4">
              <Clock className="size-5 text-brand" />
              <p className="mt-2 text-xs font-semibold text-muted">{c.hours}</p>
              <p className="text-sm font-bold text-ink">{site.hours[locale]}</p>
            </div>
            <div className="rounded-[26px] border border-line bg-surface p-4">
              <MapPin className="size-5 text-brand" />
              <p className="mt-2 text-xs font-semibold text-muted">{c.location}</p>
              <p className="text-sm font-bold text-ink">{site.city[locale]}</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.form initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} onSubmit={submit} className="rounded-[30px] border border-line bg-surface p-6 shadow-soft sm:p-8">
          <h2 className="text-2xl font-extrabold text-ink">{c.formTitle}</h2>
          <div className="mt-5 space-y-4">
            <label className="block"><span className="text-sm font-semibold text-ink">{c.name}</span><input required autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} /></label>
            <label className="block"><span className="text-sm font-semibold text-ink">{c.phone}</span><input required type="tel" dir="ltr" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${input} rtl:text-end`} /></label>
            <label className="block"><span className="text-sm font-semibold text-ink">{c.message}</span><textarea rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className="mt-1.5 w-full rounded-2xl border-2 border-line bg-bg p-4 text-[16px] text-ink outline-none focus:border-brand" /></label>
          </div>
          <motion.button whileTap={{ scale: 0.96 }} type="submit" className="bg-brand-gradient mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full font-bold text-white shadow-[0_12px_30px_-10px_rgba(255,122,47,0.65)]">
            <Send className="size-5 rtl:-scale-x-100" /> {sent ? c.sent : c.send}
          </motion.button>
        </motion.form>
      </section>
      <div className="pb-16"><Faq /></div>
    </>
  );
}
