import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Outfit, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { locales, isLocale, site, type Locale } from "@/config/site";
import { getDict } from "@/i18n";
import { LocaleProvider } from "@/components/providers";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale as Locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · ${site.name[locale as Locale] ?? site.name.en}` },
    description: t.meta.description,
    alternates: { languages: { en: "/en/", ar: "/ar/" } },
    openGraph: { title: t.meta.title, description: t.meta.description, type: "website", locale: locale === "ar" ? "ar_AE" : "en_AE" },
    icons: { icon: "/icon.svg", apple: "/icon.svg" },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, title: site.shortName, statusBarStyle: "black-translucent" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b1a33" },
    { media: "(prefers-color-scheme: dark)", color: "#070f1f" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={t.dir} className={`${inter.variable} ${outfit.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <LocaleProvider locale={locale} t={t}>
          <Header />
          <main className="pb-24 lg:pb-0">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <BottomNav />
        </LocaleProvider>
      </body>
    </html>
  );
}
