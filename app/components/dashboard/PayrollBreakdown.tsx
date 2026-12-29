"use client";

import React from "react";
import { useT } from "../../i18n/useT";
import { money } from "../../lib/payroll";
import { Card } from "../ui";

const items = [
  { label: "Net Salaries", amount: 118450, color: "#3b82f6" },
  { label: "Taxes", amount: 52100, color: "#fb923c" },
  { label: "Insurance", amount: 43500, color: "#2dd4bf" },
];

const RADIUS = 86;
const LENGTH = 2 * Math.PI * RADIUS;
const sum = items.reduce((s, i) => s + i.amount, 0);
const arcs = items.map((item, i) => ({
  ...item,
  size: (item.amount / sum) * LENGTH,
  start: (items.slice(0, i).reduce((s, x) => s + x.amount, 0) / sum) * LENGTH,
}));

export default function PayrollBreakdown() {
  const t = useT();
  return (
    <Card className="p-5 sm:p-[31px] sm:pb-10">
      <h2 className="text-lg leading-7 font-bold">{t("Payroll Breakdown")}</h2>
      <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row">
        <div className="relative h-48 w-48 shrink-0">
          <svg viewBox="0 0 192 192" className="h-full w-full rotate-180" aria-hidden="true">
            {arcs.map((a) => (
              <circle key={a.label} cx="96" cy="96" r={RADIUS} fill="none" stroke={a.color} strokeWidth="20" strokeDasharray={`${a.size} ${LENGTH - a.size}`} strokeDashoffset={-a.start} />
            ))}
          </svg>
          <p className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl leading-[25px] font-bold">216,500</span>
            <span className="text-xs font-medium tracking-[0.6px] text-gray-400">{t("EGP")}</span>
          </p>
        </div>
        <dl className="flex w-full flex-col gap-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-sm leading-5">
              <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ background: item.color }} />
              <dt className="flex-1 font-medium text-gray-600">{t(item.label)}</dt>
              <dd className="font-bold">{money(item.amount)} {t("EGP")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
