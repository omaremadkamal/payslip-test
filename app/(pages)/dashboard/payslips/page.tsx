"use client";

import { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { samplePayslips } from "@/app/lib/data";
import { downloadCsv } from "@/app/lib/csv";
import { Button, Empty, IconButton, PageBody, Pager, SearchInput, Select, Table } from "@/app/components/ui";
import PayslipRow from "@/app/components/payroll/PayslipRow";

const PAGE = 10;

export default function PayslipsPage() {
  const t = useT();
  const { notify } = useAppData();
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("December 2025");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const found = samplePayslips.filter(
    (s) => s.month === month && (!status || s.status === status) && s.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const reset = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setPage(1); };

  return (
    <PageBody className="flex flex-col gap-6">
      <h1 className="sr-only">{t("Payslips")}</h1>
      <div className="no-print flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,320px)_auto_auto] sm:justify-start">
          <SearchInput value={query} onChange={reset(setQuery)} placeholder={t("Search employee...")} />
          <Select aria-label={t("Month")} value={month} onChange={(e) => reset(setMonth)(e.target.value)}>
            <option value="December 2025">{t("December 2025")}</option>
            <option value="November 2025">{t("November 2025")}</option>
          </Select>
          <Select aria-label={t("Status")} value={status} onChange={(e) => reset(setStatus)(e.target.value)}>
            <option value="">{t("All Statuses")}</option>
            <option value="Sent">{t("Sent")}</option>
            <option value="Draft">{t("Draft")}</option>
          </Select>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon="printer" onClick={() => window.print()} className="h-[42px] px-4 rounded-xl text-sm font-medium">{t("Print Batch")}</Button>
          <Button variant="dark" icon="arrow-down-tray" className="h-[42px] px-4 rounded-xl text-sm font-medium"
            onClick={() => downloadCsv("payslips.csv", [["Employee", "Role", "Reference", "Net Pay (EGP)", "Disbursement Date", "Status"], ...found.map((s) => [s.name, s.role, s.id, s.net, s.date, s.status])])}>
            {t("Export CSV")}
          </Button>
        </div>
      </div>
      <Table
        head={["Employee", "Reference", "Net Pay", "Disbursement Date", "Status", "Actions"].map((h) => t(h))}
        footer={<Pager page={page} pageSize={PAGE} total={found.length} noun={t("payslips")} onPage={setPage} />}
      >
        {found.slice((page - 1) * PAGE, page * PAGE).map((s, i) => (
          <PayslipRow key={s.id} slip={s} index={i} actions={
            <span className="no-print inline-flex gap-1">
              <IconButton icon="eye" label={`${t("View payslip")}: ${s.name}`} href={`/payslips/view?id=${s.id}`} />
              <IconButton icon="arrow-down-tray" label={`${t("Download PDF")}: ${s.name}`} href={`/payslips/view?id=${s.id}&print=1`} />
              <IconButton icon="paper-airplane" label={`${t("Resend payslip")}: ${s.name}`} onClick={() => notify(t("Email sending is not connected yet."))} />
            </span>
          } />
        ))}
        {!found.length && <tr><td colSpan={6} className="text-center!"><Empty>{t("No payslips match these filters.")}</Empty></td></tr>}
      </Table>
    </PageBody>
  );
}
