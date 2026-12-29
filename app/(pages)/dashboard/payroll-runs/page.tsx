"use client";

import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { useAppData } from "@/app/context/AppDataContext";
import { formatDate } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import { Button, Icon, IconButton, PageTitle, Pill, Table } from "@/app/components/ui";

export default function PayrollRunsPage() {
  const t = useT();
  const { language } = useLanguage();
  const { runs, setRuns, notify } = useAppData();

  return (
    <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-8 px-4 py-6 sm:px-8 lg:pt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageTitle title={t("Payroll Runs")} subtitle={t("Manage, review, and approve your monthly payroll calculations.")} />
        <Button href="/dashboard/payroll-runs/new" className="h-11 px-5 rounded-xl text-base font-bold"><Icon name="plus" className="w-5 h-5" strokeWidth={2} />{t("New Run")}</Button>
      </div>
      <Table
        minWidth="min-w-[980px]"
        head={["Run Name", "Period", "Status", "Total Employees", "Total Cost", "Run Date", "Actions"].map((h) => t(h))}
        footer={<p className="border-t border-gray-100 bg-gray-50 px-6 py-5 text-sm text-gray-500">{t("Showing {n} of {total} runs", { n: runs.length, total: runs.length })}</p>}
      >
        {runs.map((run) => {
          const done = run.status === "Completed";
          return (
            <tr key={run.id} className="h-[91px] border-gray-100!">
              <td><p className="max-w-[180px] text-base leading-5 font-bold">{t(run.name)}</p><p className="mt-0.5 text-xs text-gray-400">ID: #{run.id}</p></td>
              <td className="text-gray-600"><bdi dir="ltr">{run.period}</bdi></td>
              <td><Pill tone={done ? "mint" : "gray"} icon={done ? "check" : "pencil-square"}>{t(run.status)}</Pill></td>
              <td className="font-medium">{run.headcount ?? run.employeeIds.length}</td>
              <td className="font-bold">{run.cost ? `${money(run.cost)} ${t("EGP")}` : "-"}</td>
              <td className="text-gray-500">{run.runDate ? formatDate(run.runDate, language) : "-"}</td>
              <td>
                {done ? (
                  <IconButton icon="eye" label={t("View payslips")} href="/dashboard/payslips" />
                ) : (
                  <span className="inline-flex gap-1">
                    <IconButton icon="play" label={t("Review and run")} href={`/dashboard/payroll-runs/review?id=${run.id}`} className="text-emerald-600 hover:bg-emerald-50" />
                    <IconButton icon="pencil-square" label={t("Edit draft")} href={`/dashboard/payroll-runs/new?id=${run.id}`} />
                    <IconButton icon="trash" label={t("Delete draft")} className="text-red-500 hover:bg-red-50" onClick={() => { setRuns((l) => l.filter((r) => r.id !== run.id)); notify(t("Draft deleted.")); }} />
                  </span>
                )}
              </td>
            </tr>
          );
        })}
      </Table>
    </div>
  );
}
