"use client";

import Navbar from "@/app/components/Navbar";
import AboutHero from "@/app/components/AboutHero";
import AboutMission from "@/app/components/AboutMission";
import AboutDifferent from "@/app/components/AboutDifferent";
import AboutVision from "@/app/components/AboutVision";
import AboutCTA from "@/app/components/AboutCTA";
import AboutFooter from "@/app/components/AboutFooter";
import { useLanguage } from "@/app/context/LanguageContext";

export default function AboutPage() {
  const { dir } = useLanguage();
  return (
    <div dir={dir} className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <AboutHero />
        <AboutMission />
        <AboutDifferent />
        <AboutVision />
        <AboutCTA />
      </main>
      <AboutFooter />
    </div>
  );
}
