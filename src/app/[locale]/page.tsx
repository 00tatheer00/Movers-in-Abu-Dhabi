import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Services from "@/components/home/Services";
import Fleet from "@/components/home/Fleet";
import Pricing from "@/components/home/Pricing";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import AreasPreview from "@/components/home/AreasPreview";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Fleet />
      <Pricing />
      <HowItWorks />
      <WhyUs />
      <AreasPreview />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
