import type { Metadata } from "next";
import { site, type Locale } from "@/config/site";
import { getDict, type Dict } from "@/i18n";

/** Full SEO + link-preview metadata (Open Graph, Twitter/X, hreflang) for a page. */
export function buildMeta(locale: Locale, { title, description, path = "" }: { title: string; description?: string; path?: string }): Metadata {
  const t = getDict(locale);
  const desc = description ?? t.meta.description;
  const url = `/${locale}/${path ? `${path}/` : ""}`;
  const image = { url: `/og/og-${locale}.jpg`, width: 1200, height: 630, alt: t.meta.title, type: "image/jpeg" };
  return {
    metadataBase: new URL(site.url),
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: { en: `/en/${path ? `${path}/` : ""}`, ar: `/ar/${path ? `${path}/` : ""}`, "x-default": `/en/${path ? `${path}/` : ""}` },
    },
    openGraph: {
      type: "website",
      siteName: site.name[locale],
      title,
      description: desc,
      url,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? ["en_AE"] : ["ar_AE"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: desc, images: [image.url] },
  };
}

export const pageMeta = (pick: (t: Dict) => [string, string?], path: string) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const t = getDict(locale as Locale);
    const [title, description] = pick(t);
    return buildMeta(locale as Locale, { title: `${title} · ${site.name[locale as Locale]}`, description, path });
  };
