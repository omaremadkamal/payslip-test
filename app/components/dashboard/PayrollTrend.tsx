"use client";

import React, { useState } from "react";
import { useT } from "../../i18n/useT";
import { Card, Icon } from "../ui";

/** Positions read from the Figma chart: y is a percentage from the top of the plot. */
const points = [
  { month: "Nov", y: 55 },
  { month: "Dec", y: 55 },
  { month: "Jan", y: 47 },
  { month: "Feb", y: 40 },
  { month: "Apr", y: 33 },
];
const axis = ["200,000", "150,000", "100,000", "50,000"];

export default function PayrollTrend() {
  const t = useT();
  const [range, setRange] = useState(5);
  const shown = points.slice(-range).map((p, i, list) => ({ ...p, x: (i / (list.length - 1)) * 100 }));
  const line = shown.reduce((d, p, i) => {
    if (!i) return `M ${p.x} ${p.y}`;
    const q = shown[i - 1];
    const mid = (q.x + p.x) / 2;
    return `${d} C ${mid} ${q.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
  }, "");
  const last = shown[shown.length - 1];

  return (
    <Card className="p-5 sm:p-[31px] sm:pb-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg leading-7 font-bold">{t("Monthly Payroll Trend")}</h2>
        <span className="relative">
          <select aria-label={t("Time range")} value={range} onChange={(e) => setRange(Number(e.target.value))} className="h-[34px] appearance-none rounded-lg border border-gray-200 bg-white ps-3 pe-8 text-xs font-medium text-gray-600">
            <option value={5}>{t("Last 6 Months")}</option>
            <option value={3}>{t("Last 3 Months")}</option>
          </select>
          <Icon name="chevron-down" className="pointer-events-none absolute end-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-600" />
        </span>
      </div>
      {/* Charts read left to right in both languages. */}
      <div dir="ltr" className="mt-12 flex gap-4" role="img" aria-label={t("Payroll cost rises from November to April and ends at 216,500 EGP.")}>
        <div className="flex h-[181px] w-[63px] shrink-0 flex-col justify-between text-[10px] leading-[15px] text-gray-400">
          {axis.map((a) => <span key={a} className="whitespace-nowrap">{a} {t("EGP")}</span>)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-[181px] border-b border-l border-dashed border-gray-200">
            {[0, 33, 66].map((y) => <span key={y} className="absolute inset-x-0 border-t border-dashed border-gray-100" style={{ top: `${y}%` }} />)}
            {shown.slice(1).map((p) => <span key={p.month} className="absolute inset-y-0 border-l border-dashed border-gray-200" style={{ left: `${p.x}%` }} />)}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <path d={line} fill="none" stroke="#3b82f6" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {shown.slice(1).map((p) => (
              <span key={p.month} className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue-500 ${p === last ? "bg-blue-500" : "bg-white"}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} />
            ))}
            <span className="absolute -top-9 right-0 rounded border border-gray-100 bg-white px-2 py-0.5 text-[10px] leading-[15px] font-bold shadow-card">216,500 {t("EGP")}</span>
          </div>
          <div className="mt-3 flex justify-between text-[10px] leading-[15px] text-gray-400">
            {shown.map((p) => <span key={p.month}>{t(p.month)}</span>)}
          </div>
        </div>
      </div>
    </Card>
  );
}
