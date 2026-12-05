
"use client";

// ----------------------------------------------------
// LAYOUT COMPONENTS
// ----------------------------------------------------

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// ----------------------------------------------------
// UI COMPONENTS
// ----------------------------------------------------

// ----------------------------------------------------
// SECTION COMPONENTS
// ----------------------------------------------------

import HeroSection from "./components/sections/HeroSection";
import PillarsSection from "./components/sections/PillarsSection";
import AboutSection from "./components/sections/AboutSection";
import ExpertiseSection from "./components/sections/ExpertiseSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import LeadershipSection from "./components/sections/LeadershipSection";
import ContactSection from "./components/sections/ContactSection";

// ----------------------------------------------------
// MAIN PAGE
// ----------------------------------------------------

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] text-white selection:bg-cyan-400/30 selection:text-cyan-200">

      {/* NAVIGATION */}
      <Navbar />

      {/* HERO */}
      <HeroSection />

      {/* SECURITY PILLARS */}
      <PillarsSection />

      {/* ABOUT */}
      <AboutSection />

      {/* TECHNICAL EXPERTISE */}
      <ExpertiseSection />

      {/* PROJECTS */}
      <ProjectsSection />

      {/* EXPERIENCE & JOURNEY */}
      <ExperienceSection />

      {/* LEADERSHIP */}
      <LeadershipSection />

      {/* CONTACT */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}