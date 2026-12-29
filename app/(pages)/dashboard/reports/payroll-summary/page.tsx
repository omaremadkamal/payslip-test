"use client";

import { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { samplePayslips } from "@/app/lib/data";
import { downloadCsv } from "@/app/lib/csv";
import { money } from "@/app/lib/payroll";
import { BarPage, Button, Empty, Pager, Segmented, Select, Table } from "@/app/components/ui";
import PayslipRow from "@/app/components/payroll/PayslipRow";

const PAGE = 10;
const totals = [
  { label: "Total Gross Salaries", value: 315000, box: "bg-blue-50/50 border-blue-100", text: "" },
  { label: "Total Taxes", value: 52500, box: "bg-orange-50/50 border-orange-100", text: "text-orange-600" },
  { label: "Total Insurance", value: 45100, box: "bg-emerald-50/50 border-emerald-100", text: "text-emerald-600" },
  { label: "Total Net Payout", value: 217400, box: "bg-gray-50 border-gray-100", text: "" },
];

export default function PayrollSummaryPage() {
  const t = useT();
  const [view, setView] = useState<"Monthly" | "Yearly">("Monthly");
  const [page, setPage] = useState(1);
  const yearly = view === "Yearly";
  const slips = samplePayslips;

  return (
    <BarPage
      title={t("Payroll Summary")}
      actions={
        <>
          <Segmented label={t("Period")} className="h-10 rounded-lg!" value={view} onChange={(v) => { setView(v); setPage(1); }} options={[{ value: "Monthly", label: t("Monthly") }, { value: "Yearly", label: t("Yearly") }]} />
          <Select aria-label={t("Period")} className="h-[38px]! rounded-lg! w-40">
            <option>{yearly ? "2025" : t("December 2025")}</option>
          </Select>
          <Button icon="arrow-down-tray" className="h-9 px-4 rounded-lg text-sm font-medium" onClick={() => downloadCsv("payroll-summary.csv", [["Employee", "Role", "Reference", "Net Pay (EGP)", "Disbursement Date", "Status"], ...slips.map((s) => [s.name, s.role, s.id, s.net, s.date, s.status])])}>{t("Export CSV")}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        {yearly && <p className="text-sm text-gray-500">{t("Only December 2025 has data so far.")}</p>}
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {totals.map((x) => (
            <div key={x.label} className={`rounded-xl border p-4 ${x.box}`}>
              <p className="text-xs leading-4 font-medium text-gray-500">{t(x.label)}</p>
              <p className={`mt-1 text-xl leading-7 font-bold ${x.text}`}>{money(x.value)} {t("EGP")}</p>
            </div>
          ))}
        </div>
        <Table head={["Employee", "Reference", "Net Pay", "Disbursement Date", "Status"].map((h) => t(h))} footer={<Pager page={page} pageSize={PAGE} total={slips.length} noun={t("payslips")} onPage={setPage} />}>
          {slips.slice((page - 1) * PAGE, page * PAGE).map((s, i) => <PayslipRow key={s.id} slip={s} index={i} />)}
          {!slips.length && <tr><td colSpan={5}><Empty>{t("No payslips match these filters.")}</Empty></td></tr>}
        </Table>
      </div>
    </BarPage>
  );
}
