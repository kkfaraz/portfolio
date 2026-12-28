import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MetricsBar } from "@/components/MetricsBar";
import { SystemsShowcase } from "@/components/SystemsShowcase";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0B0F19] bg-engineering-grid">
      <Navbar />
      <main>
        <HeroSection />
        <MetricsBar />
        <SystemsShowcase />
        <TechnicalArsenal />
        <ExperienceTimeline />
      </main>
      <ContactFooter />
    </div>
  );
}
