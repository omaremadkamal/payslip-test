"use client";

import React from "react";
import { useLanguage } from "./context/LanguageContext";
import { useT } from "./i18n/useT";
import { Button, Icon } from "./components/ui";

export default function NotFound() {
  const t = useT();
  const { dir, language } = useLanguage();
  return (
    <main dir={dir} className="flex min-h-screen items-center justify-center bg-white px-6 font-sans">
      <div className="flex w-full max-w-[448px] flex-col items-center text-center">
        <p className="text-[96px] leading-none font-bold text-orange-600 drop-shadow-[0_8px_24px_rgb(249_115_22/0.25)] sm:text-[141px]">404</p>
        <h1 className="mt-6 text-3xl leading-9 font-bold text-gray-900">{t("Page Not Found")}</h1>
        <p className="mt-4 text-lg leading-7 text-gray-500">{t("Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.")}</p>
        <div className="mt-12 flex w-full flex-col justify-center gap-4 sm:flex-row">
          <Button href={language === "ar" ? "/ar" : "/"} className="h-[50px] px-6 rounded-xl text-base font-bold"><Icon name="home" className="w-5 h-5" />{t("Go Back Home")}</Button>
          <Button variant="outline" href="/contact-us" className="h-[50px] px-6 rounded-xl text-base font-bold">{t("Contact Support")}</Button>
        </div>
      </div>
    </main>
  );
}
