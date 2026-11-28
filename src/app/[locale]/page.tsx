import Hero from "@/components/home/Hero";
import Stats, { Marquee } from "@/components/home/Stats";
import Services from "@/components/home/Services";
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
      <Stats />
      <Marquee />
      <Services />
      <HowItWorks />
      <WhyUs />
      <AreasPreview />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
