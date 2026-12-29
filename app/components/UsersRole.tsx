"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationType } from "../i18n/translations";
import { Icon, IconName } from "./ui";

/** Text and photo section shared by the HR and admin blocks. */
export default function UsersRole({ copy, icons, image, imageFirst, tone }: {
  copy: TranslationType["users"]["hr"]; icons: IconName[]; image: StaticImageData; imageFirst?: boolean; tone: "green" | "blue";
}) {
  const { dict } = useLanguage();
  const box = tone === "green" ? "border-green-100 bg-green-50" : "border-blue-100 bg-blue-50";
  const badge = tone === "green" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-600";
  const strong = tone === "green" ? "text-green-800" : "text-blue-800";
  const text = tone === "green" ? "text-green-900" : "text-blue-900";
  return (
    <section className={imageFirst ? "bg-white" : "bg-gray-50"}>
      <div className="mx-auto grid max-w-[1264px] items-stretch gap-14 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24 xl:px-4">
        <div className={`relative min-h-[380px] sm:min-h-[560px] lg:min-h-0 ${imageFirst ? "" : "lg:order-2"}`}>
          <div aria-hidden="true" className={`absolute -inset-2 rounded-[32px] sm:-inset-4 ${imageFirst ? "-rotate-2 bg-orange-50" : "rotate-2 bg-white"}`} />
          <Image src={image} alt={copy.imageAlt} fill sizes="(min-width: 1024px) 584px, 100vw" className="rounded-2xl object-cover shadow-xl" />
        </div>
        <div className="relative">
          <p className="text-sm leading-5 font-bold tracking-[0.7px] text-orange-600 uppercase">{copy.badge}</p>
          <h2 className="mt-2 max-w-[540px] text-3xl leading-tight font-bold text-gray-900 sm:text-4xl sm:leading-10">{copy.title}</h2>
          <p className="mt-6 text-lg leading-[29px] text-gray-500">{copy.description}</p>
          <ul className="mt-8 flex flex-col gap-6">
            {copy.items.map((item, i) => (
              <li key={item.title}>
                <h3 className="flex items-center gap-2 text-base leading-6 font-bold text-gray-900"><Icon name={icons[i]} className="w-5 h-5 text-orange-500" />{item.title}</h3>
                <p className="mt-1 ps-7 text-sm leading-5 text-gray-500">{item.description}</p>
              </li>
            ))}
          </ul>
          <div className={`mt-8 flex gap-4 rounded-xl border p-5 ${box}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${badge}`}><Icon name="check" className="w-4 h-4" strokeWidth={2.5} /></span>
            <div><p className={`text-sm leading-5 font-bold tracking-[0.35px] uppercase ${strong}`}>{dict.users.result}</p><p className={`mt-1 text-base leading-6 font-medium ${text}`}>{copy.result}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
