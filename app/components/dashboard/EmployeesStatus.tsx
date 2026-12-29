"use client";

import React from "react";
import { useT } from "../../i18n/useT";
import { Card, FigmaIcon } from "../ui";

// Bar widths follow the design, where small groups are drawn slightly larger to stay visible.
const rows = [
  { label: "Active", count: 29, width: 90, color: "bg-[#2dd4bf]", icon: "status-active", w: 26, h: 24 },
  { label: "Resigned", count: 2, width: 10, color: "bg-orange-400", icon: "status-resigned", w: 26, h: 26 },
  { label: "Terminated", count: 1, width: 5, color: "bg-[#fb4c3c]", icon: "status-terminated", w: 28, h: 28 },
];

export default function EmployeesStatus() {
  const t = useT();
  return (
    <Card className="p-5 sm:p-[31px] xl:min-h-[348px]">
      <h2 className="text-lg leading-7 font-bold">{t("Employees Status")}</h2>
      <ul className="mt-9 flex flex-col gap-10">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-3 text-sm leading-5 sm:gap-4">
            <span className="flex w-7 justify-center"><FigmaIcon name={r.icon} width={r.w} height={r.h} /></span>
            <span className="w-[84px] shrink-0 font-medium text-gray-600 sm:w-24">{t(r.label)}</span>
            <span aria-hidden="true" className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
              <span className={`block h-full rounded-full ${r.color}`} style={{ width: `${r.width}%` }} />
            </span>
            <span className="w-6 text-end font-bold sm:w-10">{r.count}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
