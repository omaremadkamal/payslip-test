"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { PayrollRun, sampleRuns } from "@/app/lib/data";
import { Button, Card, Field, Input, PageBody, PageTitle, Select } from "@/app/components/ui";
import RunTable from "@/app/components/payroll/RunTable";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const order = sampleRuns[1].employeeIds;

function NewRun() {
  const t = useT();
  const router = useRouter();
  const editId = useSearchParams().get("id");
  const { employees, runs, setRuns, notify } = useAppData();
  const editing = runs.find((r) => r.id === editId && r.status === "Draft");
  const [month, setMonth] = useState(editing ? Number(editing.id.slice(-2)) - 1 : 1);
  const [year, setYear] = useState(editing ? editing.id.slice(4, 8) : "2026");
  const [note, setNote] = useState(editing?.note ?? "");
  const [selected, setSelected] = useState(() => new Set(editing?.employeeIds ?? employees.filter((e) => e.status === "Active").map((e) => e.id)));
  const [error, setError] = useState("");

  const rank = (id: string) => { const i = order.indexOf(id); return i < 0 ? 999 : i; };
  const list = [...employees].sort((a, b) => rank(a.id) - rank(b.id));

  const save = () => {
    const ids = list.filter((e) => selected.has(e.id)).map((e) => e.id);
    if (!ids.length) return setError(t("Select at least one employee."));
    const mm = String(month + 1).padStart(2, "0");
    const id = `RUN-${year}-${mm}`;
    if (runs.some((r) => r.id === id && r.id !== editing?.id)) return setError(t("There is already a run for this month."));
    const short = MONTHS[month].slice(0, 3);
    const run: PayrollRun = {
      id, name: `${MONTHS[month]} ${year} Payroll`, status: "Draft", employeeIds: ids, note,
      period: `${short} 01 - ${short} ${new Date(Number(year), month + 1, 0).getDate()}, ${year}`,
    };
    setRuns((l) => [...l.filter((r) => r.id !== editing?.id), run]);
    notify(t("Draft saved."));
    router.push(`/dashboard/payroll-runs/review?id=${id}`);
  };

  return (
    <PageBody className="flex flex-col gap-8">
      <PageTitle title={t("New Payroll Run")} subtitle={t("Configure and initiate a new payroll calculation for your organization.")} />
      <div className="flex flex-col gap-6">
        <Card className="p-6">
          <h2 className="text-lg leading-7 font-bold">{t("Run Configuration")}</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <Field label={t("Month")} gap="gap-1">
              {(id) => <Select id={id} size="md" className="bg-gray-50!" value={month} onChange={(e) => setMonth(Number(e.target.value))}>{MONTHS.map((m, i) => <option key={m} value={i}>{t(m)}</option>)}</Select>}
            </Field>
            <Field label={t("Year")} gap="gap-1">
              {(id) => <Select id={id} size="md" className="bg-gray-50!" value={year} onChange={(e) => setYear(e.target.value)}>{["2025", "2026", "2027"].map((y) => <option key={y}>{y}</option>)}</Select>}
            </Field>
            <Field label={t("Note (Optional)")} gap="gap-1">
              {(id) => <Input id={id} size="md" className="bg-gray-50!" placeholder={t("e.g. Regular Monthly Run")} value={note} onChange={(e) => setNote(e.target.value)} />}
            </Field>
          </div>
        </Card>
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="text-lg leading-7 font-bold">{t("Select Employees")}</h2>
          <p className="text-sm text-gray-500">{t("{n} Employees Available", { n: employees.length })} · {t("{n} selected", { n: selected.size })}</p>
        </div>
        <RunTable employees={list} selected={selected} onChange={(s) => { setSelected(s); setError(""); }} />
        {error && <p role="alert" className="text-end text-sm text-red-600">{error}</p>}
        <div className="flex flex-wrap justify-end gap-4 pt-4">
          <Button variant="outline" href="/dashboard/payroll-runs" className="h-[46px] px-6 rounded-xl text-base font-medium">{t("Cancel")}</Button>
          <Button onClick={save} className="h-[46px] px-8 rounded-xl text-base font-bold">{t("Calculate & Save Draft")}</Button>
        </div>
      </div>
    </PageBody>
  );
}

function PageContent() {
  return <Suspense fallback={null}><NewRun /></Suspense>;
}

export default function Page() {
  return <ResetOnLeave><PageContent /></ResetOnLeave>;
}
