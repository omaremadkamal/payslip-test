"use client";

import Image from "next/image";
import illustration from "@/public/hero-illustration.png.png";
import { useLanguage } from "../context/LanguageContext";
import { Button } from "./ui";

export default function Hero() {
  const { dict } = useLanguage();
  return (
    <section className="mx-auto flex max-w-[1219px] flex-col items-center gap-10 px-4 pt-10 pb-16 lg:flex-row lg:items-center lg:gap-5 lg:pt-20 xl:h-[1120px] xl:items-start xl:pt-[174px]">
      <div className="w-full lg:flex-1 xl:pt-[50px]">
        <h1 className="max-w-[581px] text-[32px] leading-[1.4] font-medium text-ink sm:text-[40px] xl:text-5xl xl:leading-[69px] ltr:xl:tracking-[-0.045em]">{dict.hero.title}</h1>
        <p className="mt-6 max-w-[581px] text-base leading-7 font-medium text-ink sm:text-lg xl:mt-8 xl:leading-[27px] rtl:xl:leading-[37px]">{dict.hero.description}</p>
        <Button variant="brand" href="/signup" className="mt-8 h-[45px] rounded-lg px-[35px] text-base font-medium">{dict.hero.startNow}</Button>
      </div>
      <Image src={illustration} alt="" priority sizes="(min-width: 1024px) 586px, 100vw" className="h-auto w-full max-w-[480px] object-contain lg:w-1/2 lg:max-w-[586px] xl:h-[496px]" />
    </section>
  );
}
