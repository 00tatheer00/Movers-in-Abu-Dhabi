"use client";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import { site, waLink } from "@/config/site";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import { submitLead } from "@/lib/pricing";
import { contactMessage } from "@/lib/whatsapp";
import Faq from "@/components/home/Faq";

export default function ContactPage() {
  const { t, locale } = useLocale();
  const c = t.contact;
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const rows = [
    { href: waLink(), label: c.whatsapp, value: t.nav.whatsapp, Icon: WhatsAppIcon, ext: true },
    { href: site.phoneHref, label: c.call, value: site.phone, Icon: Phone, ltr: true },
    { href: `mailto:${site.email}`, label: c.email, value: site.email, Icon: Mail },
  ];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.phone) return;
    window.open(waLink(contactMessage({ locale, ...f })), "_blank", "noopener,noreferrer");
    void submitLead({ kind: "contact", ...f, locale });
    setSent(true);
  };
  const input = "mt-1.5 h-12 w-full rounded-2xl border border-line bg-bg px-4 text-[16px] text-ink outline-none transition-colors focus:border-navy dark:focus:border-white/40";

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal>
            <ul className="divide-y divide-line border-y border-line">
              {rows.map(({ href, label, value, Icon, ext, ltr }) => (
                <li key={label}>
                  <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-5">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-[#b9741a] dark:text-brand"><Icon className="size-5" /></span>
                    <span className="flex-1">
                      <span className="block text-[13px] text-muted">{label}</span>
                      <span className="block text-[17px] font-semibold text-ink group-hover:text-brand" dir={ltr ? "ltr" : undefined}>{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 py-5">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-[#b9741a] dark:text-brand"><Clock className="size-5" /></span>
                <span><span className="block text-[13px] text-muted">{c.hours}</span><span className="block font-semibold text-ink">{site.hours[locale]}</span></span>
              </li>
              <li className="flex items-center gap-4 py-5">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-[#b9741a] dark:text-brand"><MapPin className="size-5" /></span>
                <span><span className="block text-[13px] text-muted">{c.location}</span><span className="block font-semibold text-ink">{site.city[locale]}</span></span>
              </li>
            </ul>
          </Reveal>
          <Reveal>
            <form onSubmit={submit} className="rounded-[28px] border border-line bg-surface p-7 shadow-soft sm:p-9">
              <h2 className="font-display text-2xl font-semibold text-ink">{c.formTitle}</h2>
              <div className="mt-6 space-y-4">
                <label className="block"><span className="text-sm font-medium text-ink">{c.name}</span><input required autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} /></label>
                <label className="block"><span className="text-sm font-medium text-ink">{c.phone}</span><input required type="tel" dir="ltr" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${input} rtl:text-end`} /></label>
                <label className="block"><span className="text-sm font-medium text-ink">{c.message}</span><textarea rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className="mt-1.5 w-full rounded-2xl border border-line bg-bg p-4 text-[16px] text-ink outline-none focus:border-navy dark:focus:border-white/40" /></label>
              </div>
              <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand font-semibold text-brand-ink transition-colors hover:bg-brand-hover">
                <Send className="size-4 rtl:-scale-x-100" /> {sent ? c.sent : c.send}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  );
}
