"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function UsersHero() {
  const { dict } = useLanguage();
  return (
    <section className="flex flex-col items-center bg-orange-50 px-4 pt-16 pb-20 text-center lg:h-[554px] lg:pt-[152px]">
      <h1 className="max-w-[880px] text-4xl leading-[1.1] font-bold text-gray-900 sm:text-5xl lg:text-[60px] lg:leading-[60px] rtl:lg:leading-[1.2]">{dict.users.heroTitle}</h1>
      <p className="mt-6 max-w-[840px] text-lg leading-8 text-gray-500 lg:text-xl lg:leading-[32.5px]">{dict.users.heroDesc}</p>
    </section>
  );
}
