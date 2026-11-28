export type Area = { id: string; en: string; ar: string; zone: "city" | "uae"; km?: number };

export const areas: Area[] = [
  { id: "khalifa-city", en: "Khalifa City", ar: "مدينة خليفة", zone: "city" },
  { id: "al-reem", en: "Al Reem Island", ar: "جزيرة الريم", zone: "city" },
  { id: "yas", en: "Yas Island", ar: "جزيرة ياس", zone: "city" },
  { id: "saadiyat", en: "Saadiyat Island", ar: "جزيرة السعديات", zone: "city" },
  { id: "mbz", en: "Mohammed Bin Zayed City", ar: "مدينة محمد بن زايد", zone: "city" },
  { id: "al-raha", en: "Al Raha Beach", ar: "شاطئ الراحة", zone: "city" },
  { id: "al-reef", en: "Al Reef", ar: "الريف", zone: "city" },
  { id: "al-ghadeer", en: "Al Ghadeer", ar: "الغدير", zone: "city" },
  { id: "mussafah", en: "Mussafah", ar: "مصفح", zone: "city" },
  { id: "shamkha", en: "Al Shamkha", ar: "الشامخة", zone: "city" },
  { id: "baniyas", en: "Baniyas", ar: "بني ياس", zone: "city" },
  { id: "corniche", en: "Corniche", ar: "الكورنيش", zone: "city" },
  { id: "khalidiyah", en: "Al Khalidiyah", ar: "الخالدية", zone: "city" },
  { id: "bateen", en: "Al Bateen", ar: "البطين", zone: "city" },
  { id: "mushrif", en: "Al Mushrif", ar: "المشرف", zone: "city" },
  { id: "masdar", en: "Masdar City", ar: "مدينة مصدر", zone: "city" },
  { id: "shakhbout", en: "Shakhbout City", ar: "مدينة شخبوط", zone: "city" },
  { id: "al-falah", en: "Al Falah", ar: "الفلاح", zone: "city" },
  { id: "dubai", en: "Dubai", ar: "دبي", zone: "uae", km: 140 },
  { id: "al-ain", en: "Al Ain", ar: "العين", zone: "uae", km: 160 },
  { id: "sharjah", en: "Sharjah", ar: "الشارقة", zone: "uae", km: 170 },
  { id: "ajman", en: "Ajman", ar: "عجمان", zone: "uae", km: 185 },
  { id: "ruwais", en: "Ruwais", ar: "الرويس", zone: "uae", km: 240 },
  { id: "rak", en: "Ras Al Khaimah", ar: "رأس الخيمة", zone: "uae", km: 250 },
  { id: "fujairah", en: "Fujairah", ar: "الفجيرة", zone: "uae", km: 270 },
];

export const areaById = (id: string) => areas.find((a) => a.id === id);
