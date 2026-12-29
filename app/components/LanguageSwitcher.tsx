"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { Locale } from "../i18n/translations";
import { FigmaIcon } from "./ui";

const options: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
];

export default function LanguageSwitcher() {
  const { language, setLanguage, dict } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative shrink-0" ref={root}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${dict.nav.changeLanguage}: ${language.toUpperCase()}`}
        className="flex h-10 items-center justify-center gap-[5px] rounded-xl bg-[#f5f4f5] px-3 text-sm uppercase text-black/65 hover:bg-gray-200 lg:h-[47px] lg:w-[113px]"
      >
        <FigmaIcon name="globe" width={12} height={12} />
        {language}
        <FigmaIcon name="caret-down" width={12} height={7} />
      </button>
      {open && (
        <ul className="absolute end-0 z-50 mt-2 w-36 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-lg">
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                lang={o.value}
                aria-pressed={language === o.value}
                onClick={() => { setLanguage(o.value); setOpen(false); }}
                className={`w-full px-4 py-2 text-start text-sm hover:bg-orange-50 ${language === o.value ? "font-bold text-brand" : "text-ink"}`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
