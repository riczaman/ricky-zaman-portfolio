import ClientShell from "@/components/ClientShell";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ToolboxSection from "@/components/sections/ToolboxSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TravelSection from "@/components/sections/TravelSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <ClientShell>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ToolboxSection />
      <ProjectsSection />
      <TravelSection />
      <Footer />
    </ClientShell>
  );
}
