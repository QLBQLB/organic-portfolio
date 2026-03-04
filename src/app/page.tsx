import { Header, Footer } from "@/components/layout";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import WorksPreviewSection from "@/components/sections/WorksPreviewSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="neon-bg">
        <HeroSection />
        <AboutSection />
        <WorksPreviewSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
