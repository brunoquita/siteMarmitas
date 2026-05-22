import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Benefits } from "@/components/sections/Benefits";
import { Faq } from "@/components/sections/Faq";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Plans } from "@/components/sections/Plans";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

// Page composition lives here. Each section is isolated in components/sections
// so beginners can adjust one part of the landing page without touching others.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Plans />
        <Benefits />
        <Gallery />
        <Testimonials />
        <Faq />
        <WhatsAppCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
