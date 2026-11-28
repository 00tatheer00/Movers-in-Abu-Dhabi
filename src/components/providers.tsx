"use client";
import { createContext, useContext } from "react";
import type { Dict } from "@/i18n";
import type { Locale } from "@/config/site";

type Ctx = { locale: Locale; t: Dict; href: (p?: string) => string };
const LocaleCtx = createContext<Ctx | null>(null);

export const localeHref = (locale: Locale, p = "") => `/${locale}${p ? `/${p.replace(/^\//, "")}` : ""}/`;

export function LocaleProvider({ locale, t, children }: { locale: Locale; t: Dict; children: React.ReactNode }) {
  return <LocaleCtx.Provider value={{ locale, t, href: (p) => localeHref(locale, p) }}>{children}</LocaleCtx.Provider>;
}

export function useLocale() {
  const c = useContext(LocaleCtx);
  if (!c) throw new Error("useLocale outside provider");
  return c;
}
