"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { useLocale } from "@/components/providers";

export default function LangSwitch() {
  const { locale, t } = useLocale();
  const path = usePathname() || `/${locale}/`;
  const other = locale === "en" ? "ar" : "en";
  const target = path.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}/`;
  return (
    <Link href={target} className="flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-bold text-ink transition active:scale-95 hover:border-brand/40">
      <Languages className="size-4 text-brand" />
      {t.switchTo}
    </Link>
  );
}
