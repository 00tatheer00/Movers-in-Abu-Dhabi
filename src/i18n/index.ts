import en, { type Dict } from "./en";
import ar from "./ar";
import type { Locale } from "@/config/site";

const dicts: Record<Locale, Dict> = { en, ar };
export const getDict = (l: Locale): Dict => dicts[l] ?? en;
export type { Dict };
