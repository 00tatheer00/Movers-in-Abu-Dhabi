"use client";
import Link from "next/link";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7a2f" />
          <stop offset="1" stopColor="#ffb340" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lg)" />
      <path d="M8 14.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V25H8V14.5Z" fill="#fff" />
      <path d="M25 17h4.6a2 2 0 0 1 1.7.95l2.2 3.6c.3.45.5 1 .5 1.55V25h-9v-8Z" fill="#0b1530" />
      <path d="M27 19h2.6l1.6 2.6H27V19Z" fill="#9fd3ff" />
      <circle cx="13" cy="26.5" r="3" fill="#0b1530" stroke="#fff" strokeWidth="1.6" />
      <circle cx="28.5" cy="26.5" r="3" fill="#0b1530" stroke="#fff" strokeWidth="1.6" />
      <path d="M11.5 16.5h7M11.5 19.5h4.5" stroke="#ff7a2f" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  const { locale, href } = useLocale();
  return (
    <Link href={href()} className="group flex items-center gap-2.5" aria-label={site.name[locale]}>
      <LogoMark className="size-9 transition-transform duration-300 group-hover:-rotate-6 group-active:scale-90" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap text-[17px] font-extrabold tracking-tight text-ink">{site.name[locale]}</span>
        <span className="mt-1 whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">{locale === "ar" ? "أبوظبي" : "Abu Dhabi"}</span>
      </span>
    </Link>
  );
}
