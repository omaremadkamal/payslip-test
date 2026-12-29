"use client";

import React from "react";
import { useT } from "../../i18n/useT";
import { useLanguage } from "../../context/LanguageContext";
import { formatDate } from "../../lib/data";
import { Card, FigmaIcon } from "../ui";

export default function PayrollRunStatus() {
  const t = useT();
  const { language } = useLanguage();
  return (
    <Card className="p-5 sm:p-[31px]">
      <h2 className="text-lg leading-7 font-bold">{t("Payroll Run Status")}</h2>
      <div className="mt-8 rounded-2xl border border-gray-100 bg-[#f8fafc] p-[23px] text-sm">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-medium text-gray-500">{t("Last Run:")}</span>
          <span className="text-base font-bold">{t("December 2025")}</span>
        </p>
        <p className="mt-6 inline-flex h-10 items-center gap-3 rounded-lg bg-emerald-50 px-3 font-bold text-emerald-600">
          <FigmaIcon name="run-completed" width={16} height={20} />
          {t("Run Completed")}
        </p>
        <p className="mt-8 flex justify-between"><span className="text-gray-500">{t("Total Employees:")}</span><b>32</b></p>
        <p className="mt-3 flex justify-between"><span className="text-gray-500">{t("Run Date:")}</span><b>{formatDate("2025-12-28", language)}</b></p>
      </div>
    </Card>
  );
}
