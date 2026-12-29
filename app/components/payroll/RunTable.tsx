"use client";

import React, { useState } from "react";
import { useT } from "../../i18n/useT";
import { Employee, payLine } from "../../lib/data";
import { money } from "../../lib/payroll";
import { Pager, Person, Pill, statusTone, Table } from "../ui";

const PAGE = 15;

/** Employee pay table shared by "New Payroll Run" and "Review Payroll Run". */
export default function RunTable({ employees, selected, onChange }: {
  employees: Employee[]; selected: Set<string>; onChange?: (next: Set<string>) => void;
}) {
  const t = useT();
  const [page, setPage] = useState(1);
  const all = employees.length > 0 && employees.every((e) => selected.has(e.id));
  const box = "h-4 w-4 align-middle";
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    onChange?.(next);
  };
  const two = (a: string, b: string) => <>{t(a)}<br />{t(b)}</>;

  return (
    <Table
      minWidth="min-w-[1000px]"
      headClass="h-[65px]"
      head={[
        <input key="all" type="checkbox" className={box} aria-label={t("Select all employees")} checked={all} disabled={!onChange} onChange={() => onChange?.(all ? new Set() : new Set(employees.map((e) => e.id)))} />,
        t("Employee"), t("Department"), two("Gross", "Salary"), two("Net", "Salary"), two("Income", "Tax"), two("Ins", "(Emp)"), two("Ins", "(Comp)"), t("Status"),
      ]}
      footer={<Pager page={page} pageSize={PAGE} total={employees.length} noun={t("employees")} onPage={setPage} />}
    >
      {employees.slice((page - 1) * PAGE, page * PAGE).map((e, i) => {
        const line = payLine(e);
        return (
          <tr key={e.id} className="h-[69px] border-gray-100!">
            <td><input type="checkbox" className={box} aria-label={e.name} checked={selected.has(e.id)} disabled={!onChange} onChange={() => toggle(e.id)} /></td>
            <td><Person bold name={e.name} detail={e.email} tone={i + 2} size="w-8 h-8 text-xs" /></td>
            <td className="text-gray-600">{t(e.department)}</td>
            <td className="font-medium">{money(line.gross)}</td>
            <td className="font-bold text-orange-600">{money(line.net)}</td>
            <td className="text-gray-600">{money(line.tax)}</td>
            <td className="text-gray-600">{money(line.insEmp)}</td>
            <td className="text-gray-400">{money(line.insComp)}</td>
            <td><Pill tone={statusTone[e.status]} className={`rounded-full px-2.5 py-0.5 font-medium ${e.status === "Active" ? "bg-green-100! text-green-800!" : ""}`}>{t(e.status)}</Pill></td>
          </tr>
        );
      })}
    </Table>
  );
}

export function runTotals(employees: Employee[]) {
  return employees.map(payLine).reduce(
    (s, l) => ({ cost: s.cost + l.gross + l.insComp, net: s.net + l.net, deductions: s.deductions + l.tax + l.insEmp + l.insComp }),
    { cost: 0, net: 0, deductions: 0 },
  );
}
