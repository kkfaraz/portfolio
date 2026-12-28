import { Navbar } from "@/components/Navbar";
import { CursorGlow } from "@/components/CursorGlow";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsStrip } from "@/components/HighlightsStrip";
import { SelectedWork } from "@/components/SelectedWork";
import { HowIEngineer } from "@/components/HowIEngineer";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationResearchSection } from "@/components/EducationResearchSection";
import { EngineeringNotes } from "@/components/EngineeringNotes";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen bg-ink text-paper">
      <CursorGlow />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <HighlightsStrip />
        <SelectedWork />
        <HowIEngineer />
        <TechnicalArsenal />
        <ExperienceTimeline />
        <EducationResearchSection />
        <EngineeringNotes />
      </main>
      <ContactFooter />
    </div>
  );
}
