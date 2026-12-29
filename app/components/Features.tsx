"use client";

import Image from "next/image";
import cashStack from "@/public/cashStack.svg";
import people from "@/public/people.svg";
import aggregatorRecalculation from "@/public/aggregatorRecalculation.svg";
import securityLock from "@/public/securityLock.svg";
import fileTypePdf from "@/public/fileTypePdf.svg";
import moneyCalculator from "@/public/moneyCalculator.svg";
import { useLanguage } from "../context/LanguageContext";

const icons = [cashStack, people, aggregatorRecalculation, securityLock, fileTypePdf, moneyCalculator];

export default function Features() {
  const { dict } = useLanguage();
  return (
    <section className="mx-auto flex max-w-[1232px] flex-col items-center gap-10 px-4 pb-16 text-ink xl:min-h-[920px] xl:gap-[68px]">
      <div className="flex flex-col items-center gap-4 text-center xl:gap-[25px]">
        <h2 className="text-[30px] leading-tight font-bold sm:text-4xl xl:text-5xl xl:leading-[56px]">{dict.features.title}</h2>
        <p className="max-w-[737px] text-lg leading-7 xl:text-2xl xl:leading-8">{dict.features.subtitle}</p>
      </div>
      <ul className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dict.features.items.map((item, i) => (
          <li key={item.title} className="flex items-start gap-5 rounded-[20px] bg-[#fecea7]/34 px-5 py-8">
            <Image src={icons[i]} alt="" width={48} height={48} className="shrink-0" />
            <div>
              <h3 className="text-xl leading-[1.2] font-medium xl:text-2xl xl:leading-[28.8px]">{item.title}</h3>
              <p className="mt-2.5 text-base leading-6">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
