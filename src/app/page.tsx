import NavBar from "@/components/NavBar";
import HeroSection from "@/components/sections/HeroSection";
import IndustrySection from "@/components/sections/IndustrySection";
import AboutSection from "@/components/sections/AboutSection";
import ProductsSection from "@/components/sections/ProductsSection";
import TechSection from "@/components/sections/TechSection";
import MarketSection from "@/components/sections/MarketSection";
import BusinessModelSection from "@/components/sections/BusinessModelSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/Footer";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function Home() {
  return (
    <TracingBeam className="max-w-none px-0">
      <main className="bg-[var(--color-bg)] text-[var(--color-text)] overflow-x-hidden">
        <NavBar />
        <HeroSection />
        <IndustrySection id="industry" />
        <AboutSection id="about" />
        <ProductsSection id="products" />
        <TechSection id="technology" />
        <MarketSection id="market" />
        <BusinessModelSection id="business-model" />
        <LeadershipSection id="team" />
        <CtaSection id="contact" />
        <Footer />
      </main>
    </TracingBeam>
  );
}
