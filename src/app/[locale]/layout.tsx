import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Outfit, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { locales, isLocale, site, type Locale } from "@/config/site";
import { getDict } from "@/i18n";
import { buildMeta } from "@/lib/meta";
import { LocaleProvider } from "@/components/providers";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Loader from "@/components/layout/Loader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale as Locale);
  return {
    ...buildMeta(locale as Locale, { title: t.meta.title }),
    applicationName: site.name[locale as Locale],
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, title: site.shortName, statusBarStyle: "black-translucent" },
    formatDetection: { telephone: true },
    category: "Moving services",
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

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}try{if(sessionStorage.getItem('rm-loaded'))document.documentElement.classList.add('no-loader')}catch(e){}`;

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
          <Loader />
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
