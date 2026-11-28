import type { Metadata } from "next";
import type { Locale } from "@/config/site";
import { getDict, type Dict } from "@/i18n";

export const pageMeta = (pick: (t: Dict) => [string, string?]) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const [title, description] = pick(getDict(locale as Locale));
    return { title, description: description ?? getDict(locale as Locale).meta.description };
  };
