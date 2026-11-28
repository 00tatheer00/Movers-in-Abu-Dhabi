import { site, type Locale } from "@/config/site";

/**
 * WhatsApp messages sent from the site.
 * WhatsApp formatting: *bold*  _italic_  ```mono```
 */

const L = {
  en: {
    newRequest: "NEW MOVE REQUEST",
    ref: "Ref",
    customer: "Customer",
    name: "Name",
    phone: "Phone",
    move: "Move details",
    type: "Type",
    size: "Size",
    access: "Access",
    route: "Route",
    from: "From",
    to: "To",
    when: "Date & time",
    extras: "Extras",
    none: "None",
    estimate: "Estimate",
    notes: "Notes",
    footer: "Sent from the website quote form",
    contactTitle: "NEW ENQUIRY",
    message: "Message",
    hello: "Hello! I'd like to book a move. 👇",
  },
  ar: {
    newRequest: "طلب نقل جديد",
    ref: "رقم الطلب",
    customer: "العميل",
    name: "الاسم",
    phone: "الهاتف",
    move: "تفاصيل النقل",
    type: "النوع",
    size: "الحجم",
    access: "الوصول",
    route: "المسار",
    from: "من",
    to: "إلى",
    when: "التاريخ والوقت",
    extras: "الإضافات",
    none: "لا يوجد",
    estimate: "السعر التقديري",
    notes: "ملاحظات",
    footer: "تم الإرسال من نموذج عرض السعر على الموقع",
    contactTitle: "استفسار جديد",
    message: "الرسالة",
    hello: "مرحباً! أرغب في حجز عملية نقل. 👇",
  },
};

const LINE = "━━━━━━━━━━━━━━━━";

/** Short, readable reference like RM-6K42Q (no ambiguous 0/O/1/I). */
export function makeRef() {
  const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `RM-${s}`;
}

export function formatDate(iso: string, locale: Locale) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(y, m - 1, d));
}

const aed = (n: number, locale: Locale) => (locale === "ar" ? `${n.toLocaleString("en-US")} درهم` : `AED ${n.toLocaleString("en-US")}`);

export type QuoteMessage = {
  ref: string;
  locale: Locale;
  name: string;
  phone: string;
  type: string;
  size: string;
  access: string;
  from: string;
  to: string;
  when: string;
  extras: string[];
  estimate: [number, number];
  notes?: string;
};

export function quoteMessage(m: QuoteMessage) {
  const l = L[m.locale];
  const lines = [
    l.hello,
    "",
    `🚚 *${l.newRequest}*`,
    `*${site.name[m.locale]}* · ${site.city[m.locale]}`,
    LINE,
    `🔖 ${l.ref}: *${m.ref}*`,
    "",
    `👤 *${l.customer}*`,
    `${l.name}: ${m.name.trim()}`,
    `${l.phone}: ${m.phone.trim()}`,
    "",
    `🏠 *${l.move}*`,
    `• ${l.type}: ${m.type}`,
    `• ${l.size}: ${m.size}`,
    `• ${l.access}: ${m.access}`,
    "",
    `📍 *${l.route}*`,
    `${l.from}: *${m.from}*`,
    `${l.to}: *${m.to}*`,
    "",
    `📅 *${l.when}*`,
    m.when,
    "",
    `🧰 *${l.extras}*`,
    ...(m.extras.length ? m.extras.map((e) => `• ${e}`) : [`_${l.none}_`]),
    "",
    `💰 *${l.estimate}: ${aed(m.estimate[0], m.locale)} – ${aed(m.estimate[1], m.locale)}*`,
    ...(m.notes?.trim() ? ["", `📝 *${l.notes}*`, `_${m.notes.trim()}_`] : []),
    LINE,
    `_${l.footer}_`,
  ];
  return lines.join("\n");
}

export function contactMessage(m: { locale: Locale; name: string; phone: string; message: string }) {
  const l = L[m.locale];
  return [
    `💬 *${l.contactTitle}*`,
    `*${site.name[m.locale]}* · ${site.city[m.locale]}`,
    LINE,
    `👤 ${l.name}: *${m.name.trim()}*`,
    `📞 ${l.phone}: ${m.phone.trim()}`,
    ...(m.message.trim() ? ["", `📝 *${l.message}*`, m.message.trim()] : []),
    LINE,
  ].join("\n");
}
