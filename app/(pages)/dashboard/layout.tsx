"use client";

import React, { useCallback, useState } from "react";
import DashboardHeader from "@/app/components/dashboard/DashboardHeader";
import DashboardSidebar from "@/app/components/dashboard/DashboardSidebar";
import { useLanguage } from "@/app/context/LanguageContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { dir } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-white font-sans text-gray-900">
      <DashboardHeader path="/dliver.io/cairo branch" onMenu={() => setMenuOpen(true)} />
      <div className="flex flex-1">
        <DashboardSidebar open={menuOpen} onClose={closeMenu} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
