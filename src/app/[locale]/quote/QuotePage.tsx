"use client";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import QuoteWizard from "@/components/quote/QuoteWizard";

export default function QuotePage() {
  const { t } = useLocale();
  return (
    <>
      <PageHero title={t.quote.title} subtitle={t.quote.subtitle} />
      <div className="container-x relative z-10 -mt-10 pb-16 lg:-mt-14">
        <QuoteWizard />
      </div>
    </>
  );
}
