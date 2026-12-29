"use client";

import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Challenges from "@/app/components/Challenges";
import Footer from "@/app/components/Footer";
import { useLanguage } from "@/app/context/LanguageContext";

export default function Home() {
  const { dir } = useLanguage();
  return (
    <div dir={dir} className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Challenges />
      </main>
      <Footer />
    </div>
  );
}
