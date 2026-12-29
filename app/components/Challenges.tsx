"use client";

import { useLanguage } from "../context/LanguageContext";
import { FigmaIcon } from "./ui";

function Point({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div>
      <h3 className="flex items-center gap-2.5 text-xl leading-[1.2] font-medium xl:text-2xl xl:leading-[28.8px]">
        <FigmaIcon name={icon} width={32} height={32} />
        {title}
      </h3>
      <p className="mt-2.5 text-base leading-6">{text}</p>
    </div>
  );
}

export default function Challenges() {
  const { dict, isRTL } = useLanguage();
  return (
    <section className="mx-auto flex max-w-[1232px] flex-col items-center gap-12 px-4 pb-10 text-ink xl:min-h-[1023px] xl:gap-[68px]">
      <div className="flex flex-col items-center gap-4 text-center xl:gap-[25px]">
        <h2 className="text-[30px] leading-tight font-bold sm:text-4xl xl:text-5xl xl:leading-[56px]">{dict.challenges.title}</h2>
        <p className="text-lg leading-7 xl:text-2xl xl:leading-8">{dict.challenges.subtitle}</p>
      </div>
      <ol className="relative w-full">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-brand lg:block" />
        {dict.challenges.items.map((item) => {
          const before = <Point icon="circle-x" title={item.oldTitle} text={item.oldDesc} />;
          const after = <Point icon="rosette-check" title={item.newTitle} text={item.newDesc} />;
          return (
            <li key={item.newTitle} className="relative grid gap-5 border-t border-orange-100 py-6 first:border-t-0 lg:min-h-[148px] lg:grid-cols-2 lg:gap-[95px] lg:border-0 lg:py-0 lg:last:min-h-[100px]">
              <span aria-hidden="true" className="absolute left-1/2 top-6 hidden h-[27px] w-[27px] -translate-x-1/2 rounded-full bg-brand-dark lg:block" />
              {/* The Arabic design puts the solution first, on the right. */}
              {isRTL ? <>{after}{before}</> : <>{before}{after}</>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
