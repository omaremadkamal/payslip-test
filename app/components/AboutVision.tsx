"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Icon } from "./ui";

export default function AboutVision() {
  const { dict } = useLanguage();
  const a = dict.about;
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1264px] items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24 xl:px-4">
        <div>
          <p className="text-sm leading-5 font-bold tracking-[1.4px] text-orange-600 uppercase">{a.whoWeServe}</p>
          <h2 className="mt-3 text-3xl leading-10 font-bold text-ink sm:text-4xl">{a.builtForTitle}</h2>
          <ul className="mt-6 flex flex-col gap-6">
            {a.audiences.map((x) => (
              <li key={x.title} className="flex gap-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600"><Icon name="check" className="w-3.5 h-3.5" strokeWidth={3} /></span>
                <div><h3 className="text-base leading-6 font-bold text-ink">{x.title}</h3><p className="mt-1 text-sm leading-5 text-gray-500">{x.description}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-ink p-7 lg:min-h-[362px] lg:pt-10">
          <span aria-hidden="true" className="absolute -end-10 -top-10 h-64 w-64 rounded-full bg-orange-500 opacity-20 blur-[32px]" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-orange-400"><Icon name="eye" className="w-7 h-7" /></span>
          <h2 className="relative mt-6 text-2xl leading-8 font-bold text-white">{a.visionTitle}</h2>
          <p className="relative mt-4 text-base leading-[26px] text-gray-300">{a.vision1}</p>
          <p className="relative mt-6 text-base leading-[26px] text-gray-300">{a.vision2}</p>
        </div>
      </div>
    </section>
  );
}
