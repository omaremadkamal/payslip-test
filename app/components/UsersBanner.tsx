"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function UsersBanner() {
  const { dict } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-gray-900 px-4 py-16 text-center lg:min-h-[425px] lg:pt-32">
      <div aria-hidden="true" className="absolute inset-y-0 end-0 w-1/3 bg-linear-to-l from-orange-600 to-transparent opacity-20 rtl:bg-linear-to-r" />
      <h2 className="relative mx-auto max-w-[760px] text-[32px] leading-tight font-bold text-white sm:text-5xl sm:leading-[48px] rtl:sm:leading-[1.3]">{dict.users.bannerTitle}</h2>
      <p className="relative mx-auto mt-6 max-w-[830px] text-lg leading-8 text-gray-400 lg:text-xl lg:leading-[32.5px]">{dict.users.bannerDesc}</p>
    </section>
  );
}
