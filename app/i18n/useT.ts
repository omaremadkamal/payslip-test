"use client";

import { useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { appAr } from "./locales/app-ar";

/** Run names are generated ("March 2026 Payroll"), so they are translated by part. */
function translateRunName(text: string) {
  const match = /^([A-Z][a-z]+) (\d{4}) Payroll$/.exec(text);
  return match && appAr[match[1]] ? `رواتب ${appAr[match[1]]} ${match[2]}` : text;
}

/** Translates app-screen text. The English text is the key; anything missing stays English. */
export function useT() {
  const { language } = useLanguage();
  return useCallback(
    (text: string, values?: Record<string, string | number>) => {
      let out = language === "ar" ? (appAr[text] ?? translateRunName(text)) : text;
      if (values)
        for (const [key, value] of Object.entries(values))
          out = out.replace(`{${key}}`, String(value));
      return out;
    },
    [language],
  );
}
