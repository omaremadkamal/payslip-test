"use client";

import { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { downloadCsv } from "@/app/lib/csv";
import { BarPage, Button, Empty, SearchInput, Table } from "@/app/components/ui";

const logs = [
  { time: "Dec 28, 09:30 AM", user: "Abdelrahman", tag: "AW", action: "Finalized Payroll Run", details: "Run ID:", code: "#RUN-2025-12", ip: "192.168.1.42" },
  { time: "Dec 27, 02:15 PM", user: "super admin", tag: "AW", action: "Modified Tax Settings", details: "Updated Bracket C to 22%", ip: "192.168.1.42" },
  { time: "Dec 25, 11:00 AM", user: "System", tag: "SYS", action: "Auto-Backup", details: "Weekly database backup completed", ip: "127.0.0.1" },
];

export default function AuditLogsPage() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = logs.filter((l) => [l.user, l.action, l.details, l.code ?? "", t(l.action), t(l.details)].some((v) => v.toLowerCase().includes(q)));
  return (
    <BarPage
      title={t("System Audit Logs")}
      actions={
        <>
          <Button variant="outline" icon="funnel" className="h-[38px] px-4 rounded-lg text-sm font-medium" onClick={() => { setOpen(!open); setQuery(""); }}>{t("Filter")}</Button>
          <Button icon="arrow-down-tray" className="h-9 px-4 rounded-lg text-sm font-medium" onClick={() => downloadCsv("audit-logs.csv", [["Timestamp", "User", "Action Event", "Details", "IP Address"], ...shown.map((l) => [l.time, l.user, l.action, `${l.details} ${l.code ?? ""}`.trim(), l.ip])])}>{t("Export Logs")}</Button>
        </>
      }
    >
      {open && <SearchInput className="mb-6 max-w-md" value={query} onChange={setQuery} placeholder={t("Filter by user, action, or details...")} />}
      <Table head={["Timestamp", "User", "Action Event", "Details", "IP Address"].map((h) => t(h))}>
        {shown.map((l) => (
          <tr key={l.time} className="h-[57px]">
            <td className="whitespace-nowrap text-gray-500"><bdi dir="ltr">{l.time}</bdi></td>
            <td><span className="flex items-center gap-2 font-medium"><span aria-hidden="true" className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${l.tag === "SYS" ? "bg-gray-100 text-gray-600" : "bg-orange-100 text-orange-600"}`}>{l.tag}</span>{t(l.user)}</span></td>
            <td>{t(l.action)}</td>
            <td className="text-gray-600">{t(l.details)} {l.code && <span className="rounded bg-gray-100 px-1 py-px text-xs">{l.code}</span>}</td>
            <td className="text-gray-500">{l.ip}</td>
          </tr>
        ))}
        {!shown.length && <tr><td colSpan={5} className="text-center!"><Empty>{t("No log entries match.")}</Empty></td></tr>}
      </Table>
    </BarPage>
  );
}
