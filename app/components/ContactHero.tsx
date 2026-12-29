"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function ContactHero() {
  const { dict } = useLanguage();
  return (
    <section className="flex flex-col items-center bg-orange-50 px-4 py-12 text-center lg:h-[230px] lg:pt-[38px] lg:pb-0">
      <h1 className="text-4xl leading-[1.1] font-bold text-gray-900 sm:text-5xl sm:leading-[48px]">{dict.contact.heroTitle}</h1>
      <p className="mt-6 max-w-[768px] text-lg leading-7 text-gray-500 lg:text-xl">{dict.contact.heroDesc}</p>
    </section>
  );
}
