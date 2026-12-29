"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Button } from "./ui";

export default function AboutCTA() {
  const { dict } = useLanguage();
  const a = dict.about;
  return (
    <section className="flex flex-col items-center bg-orange-50 px-4 py-16 text-center lg:py-20">
      <h2 className="text-[26px] leading-9 font-bold text-ink sm:text-3xl">{a.readyCTA}</h2>
      <p className="mt-6 text-lg leading-7 text-gray-500">{a.joinCTA}</p>
      <div className="mt-8 flex w-full flex-col justify-center gap-4 sm:flex-row">
        <Button href="/signup" className="h-[58px] rounded-xl px-7 text-base font-bold">{a.getStartedNow}</Button>
        <Button variant="outline" href="/contact-us" className="h-[58px] rounded-xl px-7 text-base font-bold">{a.contactSales}</Button>
      </div>
    </section>
  );
}
