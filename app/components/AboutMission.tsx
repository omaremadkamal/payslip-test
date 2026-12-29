"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Icon } from "./ui";

function Way({ good, title, text }: { good?: boolean; title: string; text: string }) {
  const widths = good ? ["100%", "100%", "100%"] : ["100%", "80%", "66.6%"];
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${good ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}><Icon name={good ? "check" : "x-mark"} className="w-6 h-6" strokeWidth={2} /></span>
        <div><p className="text-base leading-6 font-bold text-ink">{title}</p><p className="text-sm leading-5 text-gray-500">{text}</p></div>
      </div>
      <div aria-hidden="true" className="mt-6 flex flex-col gap-3">{widths.map((w, i) => <span key={i} className={`h-2 rounded-full ${good ? "bg-green-50" : "bg-gray-100"}`} style={{ width: w }} />)}</div>
    </div>
  );
}

export default function AboutMission() {
  const { dict } = useLanguage();
  const a = dict.about;
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1264px] items-center gap-14 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20 xl:px-4">
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-x-2 -inset-y-4 -rotate-2 rounded-[32px] bg-orange-50 sm:-inset-4" />
          <div className="relative flex flex-col gap-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 sm:p-8">
            <Way title={a.oldWay} text={a.oldWayDesc} />
            <hr className="border-gray-50" />
            <Way good title={a.newWay} text={a.newWayDesc} />
          </div>
        </div>
        <div>
          <h2 className="max-w-[470px] text-[26px] leading-[1.2] font-bold text-ink sm:text-3xl sm:leading-9">{a.problemTitle}</h2>
          <p className="mt-6 text-lg leading-[29px] text-gray-500">{a.problemDesc}</p>
          <div className="mt-6 rounded-2xl border border-gray-100 bg-gray-50 p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl leading-7 font-bold text-orange-600"><Icon name="flag" className="w-5 h-5" />{a.missionBadge}</h3>
            <p className="mt-3 text-xl leading-8 font-medium text-ink sm:text-2xl">{a.missionTitle}</p>
            <p className="mt-4 text-base leading-6 text-gray-500">{a.missionDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
