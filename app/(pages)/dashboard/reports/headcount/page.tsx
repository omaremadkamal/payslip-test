"use client";

import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { useAppData } from "@/app/context/AppDataContext";
import { formatDate } from "@/app/lib/data";
import { downloadCsv } from "@/app/lib/csv";
import { BarPage, Button, Icon, IconName, Pill, Select, Table } from "@/app/components/ui";

const moves = [
  { name: "Youssef Kamal", dept: "Product", hired: true, date: "2025-12-10" },
  { name: "Mona Zakaria", dept: "Sales", hired: false, date: "2025-11-28" },
];

export default function HeadcountPage() {
  const t = useT();
  const { language } = useLanguage();
  const { employees } = useAppData();
  const cards: [string, number, IconName, string][] = [
    ["Total Employees", employees.length, "users", "bg-blue-100 text-blue-600"],
    ["New Hires (YTD)", 12, "user-plus", "bg-emerald-100 text-emerald-600"],
    ["Turnover (YTD)", 5, "user-minus", "bg-red-100 text-red-600"],
  ];
  return (
    <BarPage
      title={t("Headcount Report")}
      actions={
        <>
          <Select aria-label={t("Year")} className="h-[38px]! rounded-lg! w-40"><option>{t("Year 2025")}</option></Select>
          <Button icon="arrow-down-tray" className="h-9 px-4 rounded-lg text-sm font-medium" onClick={() => downloadCsv("headcount-2025.csv", [["Employee", "Department", "Type", "Date", "Status"], ...moves.map((m) => [m.name, m.dept, m.hired ? "Hired" : "Resigned", m.date, m.hired ? "Active" : "Inactive"])])}>{t("Export CSV")}</Button>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map(([label, value, icon, tone]) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-6">
            <span className={`flex h-10 w-10 items-center justify-center rounded-full ${tone}`}><Icon name={icon} /></span>
            <div><p className="text-sm leading-5 text-gray-500">{t(label)}</p><p className="text-2xl leading-8 font-bold">{value}</p></div>
          </div>
        ))}
      </div>
      <h2 className="mt-8 mb-4 text-base leading-6 font-bold">{t("Recent Movements")}</h2>
      <Table minWidth="min-w-[720px]" head={["Employee", "Department", "Type", "Date", "Status"].map((h) => t(h))}>
        {moves.map((m) => (
          <tr key={m.name} className="h-[57px] text-gray-600">
            <td className="text-base font-medium text-gray-900">{m.name}</td>
            <td>{t(m.dept)}</td>
            <td><Pill tone={m.hired ? "green" : "red"} icon={m.hired ? "arrow-right" : "arrow-left"}>{t(m.hired ? "Hired" : "Resigned")}</Pill></td>
            <td>{formatDate(m.date, language)}</td>
            <td className={`font-medium ${m.hired ? "text-gray-900" : "text-gray-400"}`}>{t(m.hired ? "Active" : "Inactive")}</td>
          </tr>
        ))}
      </Table>
    </BarPage>
  );
}
