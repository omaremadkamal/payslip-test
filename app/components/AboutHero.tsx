"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Button } from "./ui";

export default function AboutHero() {
  const { dict } = useLanguage();
  const a = dict.about;
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute inset-y-0 end-0 w-1/2 bg-linear-to-bl from-orange-50 to-white blur-[32px]" />
      <div aria-hidden="true" className="absolute start-10 top-20 h-64 w-64 rounded-full bg-orange-100 opacity-50 blur-[32px]" />
      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center px-4 pt-16 pb-20 text-center lg:h-[650px] lg:pt-[151px]">
        <h1 className="text-[40px] leading-[1.1] font-bold text-ink sm:text-6xl ltr:tracking-[-0.03em] lg:text-[72px] lg:leading-[72px] rtl:lg:leading-[1.2]">
          {a.heroTitle1} <span className="text-brand">{a.heroTitleSpan1}</span><br />
          {a.heroTitle2} <span className="text-brand">{a.heroTitleSpan2}</span>
        </h1>
        <p className="mt-8 max-w-[800px] text-lg leading-8 text-gray-500 lg:text-xl lg:leading-[32.5px]">{a.heroDesc}</p>
        <Button variant="brand" href="/signup" className="mt-10 h-14 rounded-full px-[30px] text-base font-bold shadow-lg shadow-orange-500/20">{a.startTrial}</Button>
      </div>
    </section>
  );
}
