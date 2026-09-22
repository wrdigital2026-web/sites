import { Hero } from "@/components/sections/hero";
import { AboutStats } from "@/components/sections/about-stats";
import { ServicesSection } from "@/components/sections/services-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { WhyUs } from "@/components/sections/why-us";
import { TestimonialsFaq } from "@/components/sections/testimonials-faq";
import { ContactSection } from "@/components/sections/contact-section";
import { Marquee } from "@/components/marquee";
import { services } from "@/lib/content";

const marqueeItems = services.map((s) => s.name);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marqueeItems} />
      <AboutStats />
      <ServicesSection />
      <PortfolioSection />
      <WhyUs />
      <TestimonialsFaq />
      <ContactSection />
    </>
  );
}
