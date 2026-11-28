// ─────────────────────────────────────────────────────────────
//  Edit this file to change the brand name, phone & WhatsApp.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: { en: "Rahal Movers", ar: "رحّال للنقل" },
  shortName: "Rahal",
  // TODO: replace with real numbers (international format, no spaces/+ for WhatsApp)
  phone: "+971 50 000 0000",
  phoneHref: "tel:+971500000000",
  whatsapp: "971500000000",
  email: "hello@rahalmovers.ae",
  city: { en: "Abu Dhabi, UAE", ar: "أبوظبي، الإمارات" },
  hours: { en: "Open 7 days · 7am – 11pm", ar: "يومياً · ٧ص – ١١م" },
  // Used for link previews. Set NEXT_PUBLIC_SITE_URL once the real domain is live;
  // on Vercel it falls back to the production URL automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://rahalmovers.ae"),
};

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
