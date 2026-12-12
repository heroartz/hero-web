import { AmbientBackground } from "@/components/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { BentoSkillsSection } from "@/components/BentoSkillsSection";
import { AboutProcessSection } from "@/components/AboutProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />
      <main>
        <HeroSection />
        <PortfolioSection />
        <BentoSkillsSection />
        <AboutProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
