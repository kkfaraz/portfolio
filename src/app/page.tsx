import { Navbar } from "@/components/Navbar";
import { CursorGlow } from "@/components/CursorGlow";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SelectedWork } from "@/components/SelectedWork";
import { ProjectArchive } from "@/components/ProjectArchive";
import { HowIEngineer } from "@/components/HowIEngineer";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationResearchSection } from "@/components/EducationResearchSection";
import { EngineeringNotes } from "@/components/EngineeringNotes";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen text-paper">
      <CursorGlow />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SelectedWork />
        <ProjectArchive />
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
