"use client";

import React from "react";
import { useT } from "../../i18n/useT";
import { useLanguage } from "../../context/LanguageContext";
import { formatDate, Payslip } from "../../lib/data";
import { money } from "../../lib/payroll";
import { Person, Pill } from "../ui";

export default function PayslipRow({ slip, index, actions }: { slip: Payslip; index: number; actions?: React.ReactNode }) {
  const t = useT();
  const { language } = useLanguage();
  return (
    <tr className="h-[69px]">
      <td><Person bold name={slip.name} detail={t(slip.role)} tone={index} size="w-8 h-8 text-xs" /></td>
      <td><span className="rounded bg-gray-100 px-2 py-1 text-xs whitespace-nowrap text-gray-500">{slip.id}</span></td>
      <td className="font-bold">{money(slip.net)} {t("EGP")}</td>
      <td className="text-gray-500">{formatDate(slip.date, language)}</td>
      <td><Pill tone="green" icon="check" className="rounded-full bg-green-50! px-2.5 py-1 font-bold text-green-700!">{t(slip.status)}</Pill></td>
      {actions && <td className="whitespace-nowrap">{actions}</td>}
    </tr>
  );
}
