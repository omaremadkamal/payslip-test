"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { Employee } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import { Button, Card, Icon, IconName, PageBody, PageTitle, Pill } from "@/app/components/ui";
import RunTable, { runTotals } from "@/app/components/payroll/RunTable";

function Review() {
  const t = useT();
  const router = useRouter();
  const id = useSearchParams().get("id");
  const { runs, setRuns, employees, notify } = useAppData();
  const run = runs.find((r) => (id ? r.id === id : r.status === "Draft"));

  if (!run)
    return (
      <PageBody className="text-center">
        <h1 className="text-xl font-bold">{t("Payroll run not found")}</h1>
        <Button href="/dashboard/payroll-runs" className="mt-6 h-10 px-4 rounded-xl text-sm font-medium">{t("Back to Drafts")}</Button>
      </PageBody>
    );

  const included = run.employeeIds.map((x) => employees.find((e) => e.id === x)).filter((e): e is Employee => !!e);
  const totals = runTotals(included);
  const cards: [string, number, IconName, string][] = [
    ["Total Payroll Cost", totals.cost, "banknotes", "text-orange-500"],
    ["Total Net Pay", totals.net, "wallet", "text-emerald-500"],
    ["Total Taxes & Ins.", totals.deductions, "receipt-percent", "text-blue-500"],
  ];

  const finish = () => {
    setRuns((l) => l.map((r) => (r.id === run.id ? { ...r, status: "Completed", headcount: included.length, cost: totals.cost, runDate: new Date().toISOString().slice(0, 10) } : r)));
    notify(t("Payroll run completed. No money was moved."));
    router.push("/dashboard/payroll-runs");
  };

  return (
    <PageBody className="flex flex-col gap-8">
      <PageTitle title={t("Review Payroll Run")} subtitle={<span className="flex items-center gap-2">{t(run.name)}<Pill tone={run.status === "Draft" ? "gray" : "mint"} className="rounded px-2 py-0.5 font-bold">{t(run.status)}</Pill></span>} />
      <div className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map(([label, value, icon, tone]) => (
            <Card key={label} className="relative overflow-hidden p-6">
              <Icon name={icon} className={`absolute end-5 top-5 h-16 w-16 opacity-10 ${tone}`} />
              <p className="text-sm leading-5 font-medium text-gray-500">{t(label)}</p>
              <p className="mt-1 text-2xl leading-8 font-bold">{money(value)} {t("EGP")}</p>
            </Card>
          ))}
        </div>
        <h2 className="px-1 text-lg leading-7 font-bold">{t("Includes {n} Employees", { n: included.length })}</h2>
        <RunTable employees={included} selected={new Set(run.employeeIds)} />
        <div className="flex flex-wrap justify-end gap-4 pt-4">
          <Button variant="outline" href="/dashboard/payroll-runs" className="h-[46px] px-6 rounded-xl text-base font-medium">{t("Back to Drafts")}</Button>
          {run.status === "Draft" && <Button onClick={finish} className="h-[46px] px-8 rounded-xl text-base font-bold">{t("Run Payroll")}</Button>}
        </div>
      </div>
    </PageBody>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Review /></Suspense>;
}
