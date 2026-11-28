import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/meta";
import en from "@/i18n/en";

// The bare domain is what people share most, so it carries full preview tags too.
export const metadata: Metadata = {
  ...buildMeta("en", { title: en.meta.title }),
  alternates: { canonical: "/en/", languages: { en: "/en/", ar: "/ar/", "x-default": "/en/" } },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};

// Root "/" → picks Arabic for Arabic browsers, English otherwise. Works on static hosting.
const script = `(function(){var l=(navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en';location.replace('/'+l+'/');})();`;

export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="1; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <Link href="/en/">English</Link> · <Link href="/ar/">العربية</Link>
      </noscript>
    </>
  );
}
