"use client";

import Navbar from "@/app/components/Navbar";
import UsersHero from "@/app/components/UsersHero";
import UsersHR from "@/app/components/UsersHR";
import UsersAdmins from "@/app/components/UsersAdmins";
import UsersAlignment from "@/app/components/UsersAlignment";
import UsersBanner from "@/app/components/UsersBanner";
import Footer from "@/app/components/Footer";
import { useLanguage } from "@/app/context/LanguageContext";

export default function UsersPage() {
  const { dir } = useLanguage();
  return (
    <div dir={dir} className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <UsersHero />
        <UsersHR />
        <UsersAdmins />
        <UsersAlignment />
        <UsersBanner />
      </main>
      <Footer />
    </div>
  );
}
