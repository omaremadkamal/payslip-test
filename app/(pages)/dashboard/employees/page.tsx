"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { useAppData } from "@/app/context/AppDataContext";
import { Employee, formatDate } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import {
  Button, Card, Empty, Icon, IconName, PageBody, Pager, Person, Pill, SearchInput, statusTone, Table,
} from "@/app/components/ui";
import ImportDialog from "@/app/components/employees/ImportDialog";

const PAGE = 10;

function Stat({ icon, tone, label, value, badge }: { icon: IconName; tone: string; label: string; value: number; badge?: React.ReactNode }) {
  return (
    <Card className="flex min-h-[94px] items-center gap-4 p-5 xl:gap-3 xl:px-3.5">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon name={icon} className="w-6 h-6" /></span>
      <div className="min-w-0">
        <p className="text-sm leading-5 font-medium text-gray-500 xl:tracking-tight">{label}</p>
        <p className="flex flex-wrap items-center gap-x-2 text-2xl leading-8 font-bold">{value}{badge}</p>
      </div>
    </Card>
  );
}

function RowMenu({ employee, onDelete }: { employee: Employee; onDelete: () => void }) {
  const t = useT();
  const [spot, setSpot] = useState<{ top: number; left: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!spot) return;
    const close = () => setSpot(null);
    const onDown = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(); button.current?.focus(); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    menu.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [spot]);

  const toggle = () => {
    if (spot || !button.current) return setSpot(null);
    const r = button.current.getBoundingClientRect();
    const rtl = document.documentElement.dir === "rtl";
    const left = rtl ? r.left : r.right - 192;
    setSpot({
      top: r.bottom + 135 > window.innerHeight ? r.top - 131 : r.bottom + 4,
      left: Math.max(8, Math.min(left, window.innerWidth - 200)),
    });
  };
  const item = "flex h-10 items-center gap-2 px-4 text-start text-sm hover:bg-gray-50";

  return (
    <>
      <button ref={button} type="button" onClick={toggle} aria-expanded={!!spot} aria-label={`${t("Actions")}: ${employee.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700">
        <Icon name="dots" className="w-5 h-5" strokeWidth={3} />
      </button>
      {spot && (
        <div ref={menu} style={spot} className="fixed z-40 flex w-48 flex-col rounded-xl border border-gray-100 bg-white py-1 text-gray-700 shadow-lg">
          <Link href={`/dashboard/employees/view?id=${employee.id}`} onClick={() => setSpot(null)} className={item}><Icon name="eye" className="w-4 h-4 text-gray-400" />{t("View Profile")}</Link>
          <Link href={`/dashboard/employees/edit?id=${employee.id}`} onClick={() => setSpot(null)} className={item}><Icon name="pencil-square" className="w-4 h-4 text-gray-400" />{t("Edit Details")}</Link>
          <button type="button" onClick={() => { setSpot(null); onDelete(); }} className={`${item} border-t border-gray-50 text-red-600`}><Icon name="trash" className="w-4 h-4" />{t("Delete Employee")}</button>
        </div>
      )}
    </>
  );
}

function ConfirmDelete({ employee, onCancel, onConfirm }: { employee: Employee; onCancel: () => void; onConfirm: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onCancel={onCancel} aria-labelledby="delete-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 text-gray-900 shadow-xl backdrop:bg-gray-900/50">
      <h2 id="delete-title" className="text-lg font-bold">{t("Delete this employee?")}</h2>
      <p className="mt-2 text-sm text-gray-500">{t("{name} will be removed from the employee list.", { name: employee.name })}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>{t("Cancel")}</Button>
        <Button onClick={onConfirm} className="h-10 px-4 rounded-xl text-sm font-medium bg-red-600! hover:bg-red-700!">{t("Delete Employee")}</Button>
      </div>
    </dialog>
  );
}

export default function EmployeesPage() {
  const t = useT();
  const { language } = useLanguage();
  const { employees, setEmployees, notify } = useAppData();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [importing, setImporting] = useState(false);
  const [deleting, setDeleting] = useState<Employee | null>(null);

  const q = query.trim().toLowerCase();
  const found = employees.filter((e) => [e.name, e.email, e.id].some((v) => v.toLowerCase().includes(q)));
  const current = Math.min(page, Math.max(1, Math.ceil(found.length / PAGE)));
  const count = (s: Employee["status"]) => employees.filter((e) => e.status === s).length;
  const month = (tone: string) => <span className={`rounded border px-1.5 py-0.5 text-[10px] leading-[15px] font-bold ${tone}`}>{t("This Month")}</span>;

  return (
    <PageBody className="flex flex-col gap-6">
      <h1 className="sr-only">{t("Employees")}</h1>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <SearchInput className="w-full md:max-w-md" value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder={t("Search by name, email, or ID...")} />
        <div className="flex gap-3 [&>*]:flex-1">
          <Button variant="outline" icon="arrow-up-tray" onClick={() => setImporting(true)} className="h-[42px] px-4 rounded-xl text-sm font-medium">{t("Import CSV")}</Button>
          <Button variant="strong" icon="plus" href="/dashboard/employees/new" className="h-[42px] px-4 rounded-xl text-sm font-medium">{t("Add Employee")}</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.15fr)]">
        <Stat icon="users" tone="bg-blue-50 text-blue-600" label={t("Total Employees")} value={employees.length} />
        <Stat icon="check-circle" tone="bg-emerald-50 text-emerald-600" label={t("Active")} value={count("Active")} />
        <Stat icon="user-minus" tone="bg-orange-50 text-orange-600" label={t("Resigned")} value={count("Resigned")} badge={month("border-orange-100 bg-orange-50 text-orange-600")} />
        <Stat icon="x-circle" tone="bg-red-50 text-red-600" label={t("Terminated")} value={count("Terminated")} badge={month("border-red-100 bg-red-50 text-red-600")} />
        <Stat icon="user-plus" tone="bg-indigo-50 text-indigo-600" label={t("Joined This Month")} value={4} />
      </div>

      <Table
        head={["Employee", "Status", "Role/Position", "Salary", "Join Date", "Actions"].map((h) => t(h))}
        footer={<Pager page={current} pageSize={PAGE} total={found.length} noun={t("employees")} onPage={setPage} />}
      >
        {found.slice((current - 1) * PAGE, current * PAGE).map((e, i) => (
          <tr key={e.id} className="h-[73px]">
            <td><Person name={e.name} detail={e.email} tone={i} /></td>
            <td><Pill tone={statusTone[e.status]}>{t(e.status)}</Pill></td>
            <td><p>{t(e.role)}</p><p className="text-xs text-gray-500">{t(e.department)}</p></td>
            <td><p className="font-medium">{money(e.salary)} {t("EGP")}</p><p className="text-xs text-gray-500">{t(`${e.salaryType} Salary`)}</p></td>
            <td className="text-gray-500">{formatDate(e.joinDate, language)}</td>
            <td><RowMenu employee={e} onDelete={() => setDeleting(e)} /></td>
          </tr>
        ))}
        {found.length === 0 && <tr><td colSpan={6} className="text-center!"><Empty>{t("No employees match your search.")}</Empty></td></tr>}
      </Table>

      {importing && <ImportDialog onClose={() => setImporting(false)} />}
      {deleting && (
        <ConfirmDelete
          employee={deleting}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setEmployees((list) => list.filter((e) => e.id !== deleting.id));
            setDeleting(null);
            notify(t("Employee deleted."));
          }}
        />
      )}
    </PageBody>
  );
}
