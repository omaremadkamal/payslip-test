"use client";

import React from "react";
import { useT } from "../../i18n/useT";
import { Card, FigmaIcon } from "../ui";

const cards = [
  { title: "Total Payroll Cost", value: "216,500", icon: "stat-payroll", trend: "5.2%", up: true, note: "This month vs last month" },
  { title: "Total Taxes Paid", value: "52,100", icon: "stat-taxes", trend: "24.06%", up: false, note: "18%" },
  { title: "Total Insurance Paid", value: "43,500", icon: "stat-insurance", trend: "20.0%", up: true, note: "22.7%" },
];

export default function StatCards() {
  const t = useT();
  const shell = "flex min-h-[152px] flex-col p-[23px]";
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <Card key={c.title} className={shell}>
          <div className="flex items-center gap-4">
            <FigmaIcon name={c.icon} width={40} height={40} />
            <h2 className="text-sm font-medium text-gray-500">{t(c.title)}</h2>
          </div>
          <p className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl leading-8 font-bold">{c.value}</span>
            <span className="text-sm font-medium text-gray-500">{t("EGP")}</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] leading-4">
            <FigmaIcon name={c.up ? "trend-up" : "trend-down"} width={13} height={14} />
            <span className={`font-bold ${c.up ? "text-emerald-500" : "text-red-500"}`}>{c.trend}</span>
            <span className="ms-1 text-[10px] text-gray-400">{t(c.note)}</span>
          </p>
        </Card>
      ))}
      <Card className={shell}>
        <div className="flex items-center gap-4">
          <FigmaIcon name="stat-employees" width={40} height={40} />
          <h2 className="text-sm font-medium text-gray-500">{t("Total Employees")}</h2>
        </div>
        <p className="mt-3 text-2xl leading-8 font-bold">32</p>
        <p className="mt-1 flex gap-4 text-[11px] leading-4 text-gray-400">
          <span>{t("Active")}: <b className="text-gray-700">29</b></span>
          <span>{t("Inactive")}: <b className="text-gray-700">3</b></span>
        </p>
      </Card>
    </div>
  );
}
