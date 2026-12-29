"use client";

import { useRouter } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { useAppData } from "@/app/context/AppDataContext";
import { Employee, formatDate } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import { Button, Icon, PageBody, Person, Pill, Table } from "@/app/components/ui";

const base = { phone: "", status: "Active" as const, salaryType: "Net" as const, insuranceNumber: "" };
/** Shown when the page is opened directly, without uploading a file first. */
const example: Employee[] = [
  { ...base, id: "EMP-2024-101", name: "Mona Jalal", email: "mona.j@dliver.io", role: "UX Researcher", department: "Product", salary: 19000, joinDate: "2024-02-01" },
  { ...base, id: "EMP-2024-102", name: "Tarek Kamel", email: "tarek.k@dliver.io", role: "DevOps Engineer", department: "Engineering", salary: 26000, joinDate: "2024-02-01" },
  { ...base, id: "EMP-2024-103", name: "Rania Hamdy", email: "rania.h@dliver.io", role: "Social Media Mgr", department: "Marketing", salary: 14500, joinDate: "2024-02-15" },
];

export default function ImportPreviewPage() {
  const t = useT();
  const router = useRouter();
  const { language } = useLanguage();
  const { pendingImport, setPendingImport, setEmployees, notify } = useAppData();
  const { file, rows } = pendingImport ?? { file: "new_hires_jan24.csv", rows: example };

  const leave = () => { setPendingImport(null); router.push("/dashboard/employees"); };
  const save = () => {
    setEmployees((list) => [...rows.filter((r) => !list.some((e) => e.id === r.id)), ...list]);
    notify(t("{n} employees added.", { n: rows.length }));
    leave();
  };

  return (
    <PageBody className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="check" strokeWidth={2.5} /></span>
          <div className="min-w-0">
            <h1 className="text-lg leading-7 font-bold">{t("Ready to Import")}</h1>
            <p className="text-sm text-emerald-700">{t("{n} employees found in {file}. All records are valid.", { n: rows.length, file })}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={leave} className="h-[38px] px-4 rounded-lg text-sm font-medium">{t("Cancel")}</Button>
          <Button variant="strong" icon="check" onClick={save} className="h-[38px] px-4 rounded-lg text-sm font-medium">{t("Save Employees")}</Button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-medium">{t("Employees to be added")}</h2>
        <p className="text-xs text-gray-500">{t("Showing {from}-{to} of {total}", { from: 1, to: rows.length, total: rows.length })}</p>
      </div>
      <Table head={["Data Status", "Employee", "Role/Position", "Salary", "Join Date"].map((h) => t(h))}>
        {rows.map((e, i) => (
          <tr key={e.id} className="h-[73px]">
            <td><Pill tone="green" icon="check">{t("Valid")}</Pill></td>
            <td><Person name={e.name} detail={e.email} tone={[0, 3, 4][i % 3]} /></td>
            <td><p>{t(e.role)}</p><p className="text-xs text-gray-500">{t(e.department)}</p></td>
            <td><p className="font-medium">{money(e.salary)} {t("EGP")}</p><p className="text-xs text-gray-500">{t(`${e.salaryType} Salary`)}</p></td>
            <td className="text-gray-500">{formatDate(e.joinDate, language)}</td>
          </tr>
        ))}
      </Table>
    </PageBody>
  );
}
