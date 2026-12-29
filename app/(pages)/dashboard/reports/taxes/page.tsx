"use client";

import { useT } from "@/app/i18n/useT";
import { downloadCsv } from "@/app/lib/csv";
import { money } from "@/app/lib/payroll";
import { BarPage, Button, Pill, Select, Table } from "@/app/components/ui";

const months = [
  { month: "December", gross: 315000, tax: 52500, emp: 18040, comp: 27060, paid: false },
  { month: "November", gross: 310000, tax: 51800, emp: 18020, comp: 27030, paid: true },
];

export default function TaxesPage() {
  const t = useT();
  const egp = (n: number) => `${money(n)} ${t("EGP")}`;
  const card = "relative min-h-[185px] overflow-hidden rounded-2xl bg-linear-to-br p-6 text-white shadow-lg";
  const blob = <span aria-hidden="true" className="absolute -bottom-6 -end-6 h-32 w-32 rounded-full bg-white/10" />;
  return (
    <BarPage
      title={t("Taxes & Insurance")}
      actions={
        <>
          <Select aria-label={t("Year")} className="h-[38px]! rounded-lg! w-40"><option>{t("Year 2025")}</option></Select>
          <Button icon="arrow-down-tray" className="h-9 px-4 rounded-lg text-sm font-medium" onClick={() => downloadCsv("taxes-and-insurance-2025.csv", [["Month", "Gross Payroll", "Tax Due", "Insurance (Emp)", "Insurance (Comp)", "Status"], ...months.map((m) => [m.month, m.gross, m.tax, m.emp, m.comp, m.paid ? "Paid" : "Pending"])])}>{t("Detail Report")}</Button>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${card} from-orange-500 to-orange-600`}>
          {blob}
          <h2 className="text-sm leading-5 font-medium">{t("Total Income Tax Liability")}</h2>
          <p className="mt-2 text-3xl leading-9 font-bold">{egp(625200)}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs"><span className="rounded bg-white/20 px-2 py-1">{t("Year 2025")}</span>{t("Due Date: Jan 15, 2026")}</p>
        </section>
        <section className={`${card} from-emerald-500 to-emerald-600`}>
          {blob}
          <h2 className="text-sm leading-5 font-medium">{t("Social Insurance Contributions")}</h2>
          <p className="mt-2 text-3xl leading-9 font-bold">{egp(540800)}</p>
          <dl className="relative mt-4 flex gap-6 border-t border-white/20 pt-4">
            <div><dt className="text-xs leading-4">{t("Employee Share")}</dt><dd className="text-base leading-6 font-bold">{egp(216320)}</dd></div>
            <div><dt className="text-xs leading-4">{t("Company Share")}</dt><dd className="text-base leading-6 font-bold">{egp(324480)}</dd></div>
          </dl>
        </section>
      </div>
      <h2 className="mt-8 mb-4 text-base leading-6 font-bold">{t("Monthly breakdown")}</h2>
      <Table head={["Month", "Gross Payroll", "Tax Due", "Insurance (Emp)", "Insurance (Comp)", "Status"].map((h) => t(h))}>
        {months.map((m) => (
          <tr key={m.month} className="h-[57px] text-gray-600">
            <td className="text-base font-medium text-gray-900">{t(m.month)}</td>
            <td>{egp(m.gross)}</td>
            <td className="font-medium text-orange-600">{egp(m.tax)}</td>
            <td>{egp(m.emp)}</td>
            <td>{egp(m.comp)}</td>
            <td><Pill tone={m.paid ? "green" : "yellow"} className="rounded px-2 py-1 font-medium">{t(m.paid ? "Paid" : "Pending")}</Pill></td>
          </tr>
        ))}
      </Table>
    </BarPage>
  );
}
