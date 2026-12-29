"use client";

import Navbar from "@/app/components/Navbar";
import ContactHero from "@/app/components/ContactHero";
import ContactForm from "@/app/components/ContactForm";
import ContactFAQ from "@/app/components/ContactFAQ";
import Footer from "@/app/components/Footer";
import { useLanguage } from "@/app/context/LanguageContext";

export default function ContactPage() {
  const { dir } = useLanguage();
  return (
    <div dir={dir} className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <ContactHero />
        <ContactForm />
        <ContactFAQ />
      </main>
      <Footer cta={false} />
    </div>
  );
}
