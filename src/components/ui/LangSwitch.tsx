"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { useLocale } from "@/components/providers";

export default function LangSwitch({ className = "" }: { className?: string }) {
  const { locale, t } = useLocale();
  const path = usePathname() || `/${locale}/`;
  const other = locale === "en" ? "ar" : "en";
  const target = path.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}/`;
  return (
    <Link href={target} hrefLang={other} className={`flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${className}`}>
      <Globe className="size-4" />
      {t.switchTo}
    </Link>
  );
}
