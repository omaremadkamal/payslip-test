"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Icon, IconName } from "./ui";

const icons: [IconName, string][] = [["bolt", "text-orange-500"], ["eye", "text-blue-600"], ["face-smile", "text-green-700"], ["shield-check", "text-indigo-600"]];

export default function UsersAlignment() {
  const { dict } = useLanguage();
  return (
    <section className="bg-white px-4 py-16 text-center lg:py-24">
      <h2 className="text-[26px] leading-9 font-bold text-gray-900 sm:text-3xl">{dict.users.alignmentTitle}</h2>
      <p className="mt-4 text-base leading-6 text-gray-500">{dict.users.alignmentDesc}</p>
      <ul className="mx-auto mt-10 grid max-w-[1232px] gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {dict.users.alignment.map((x, i) => (
          <li key={x.title} className="flex flex-col items-center rounded-2xl bg-gray-50 p-6">
            <span className={`flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm ${icons[i][1]}`}><Icon name={icons[i][0]} className="w-6 h-6" /></span>
            <h3 className="mt-4 text-base leading-6 font-bold text-gray-900">{x.title}</h3>
            <p className="mt-2 text-sm leading-5 text-gray-500">{x.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
