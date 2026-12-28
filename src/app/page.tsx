import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsStrip } from "@/components/HighlightsStrip";
import { SystemsShowcase } from "@/components/SystemsShowcase";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationResearchSection } from "@/components/EducationResearchSection";
import { EngineeringNotes } from "@/components/EngineeringNotes";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen bg-[#09090B] bg-editorial-dots">
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsStrip />
        <SystemsShowcase />
        <TechnicalArsenal />
        <ExperienceTimeline />
        <EducationResearchSection />
        <EngineeringNotes />
      </main>
      <ContactFooter />
    </div>
  );
}
