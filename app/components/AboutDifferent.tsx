"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Icon, IconName } from "./ui";

const icons: [IconName, string][] = [
  ["adjustments-horizontal", "bg-orange-100 text-orange-600"],
  ["shield-check", "bg-blue-100 text-blue-600"],
  ["heart", "bg-green-100 text-green-700"],
];

export default function AboutDifferent() {
  const { dict } = useLanguage();
  const a = dict.about;
  return (
    <section className="bg-gray-50 px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-[1014px]">
        <p className="text-center text-sm leading-5 font-bold tracking-[1.4px] text-orange-600 uppercase">{a.whyChooseUs}</p>
        <h2 className="mt-3 text-center text-3xl leading-10 font-bold text-ink sm:text-4xl">{a.makesUsDifferent}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-20">
          {a.differences.map((d, i) => (
            <div key={d.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card lg:p-8">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${icons[i][1]}`}><Icon name={icons[i][0]} className="w-6 h-6" /></span>
              <h3 className="mt-6 text-lg leading-7 font-bold text-ink">{d.title}</h3>
              <p className="mt-3 text-sm leading-[22.75px] text-gray-500">{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
