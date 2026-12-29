"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "../../i18n/useT";
import { useAppData } from "../../context/AppDataContext";
import { Employee, EmployeeStatus } from "../../lib/data";
import { downloadCsv, parseCsv } from "../../lib/csv";
import { Button, Icon, IconButton, isEmail } from "../ui";

const COLUMNS = ["Full Name", "Email", "Start Date", "Salary", "Status", "UID", "Job Title", "Salary Type", "Currency", "Insurance Number"];
const SAMPLE = ["John Doe", "john@ex.com", "2023-01-01", "5000", "Active", "EMP-2024-001", "Accountant", "Net", "EGP", "12345678"];

type T = ReturnType<typeof useT>;

function readRows(text: string, existing: Employee[], t: T): { rows: Employee[]; error?: string } {
  const [head = [], ...body] = parseCsv(text);
  const keys = head.map((h) => h.toLowerCase());
  const missing = COLUMNS.filter((c) => !keys.includes(c.toLowerCase()));
  if (missing.length) return { rows: [], error: t("Missing columns: {list}", { list: missing.join(", ") }) };
  if (!body.length) return { rows: [], error: t("The file has no employee rows.") };

  const ids = new Set(existing.map((e) => e.id));
  const rows: Employee[] = [];
  for (const [i, row] of body.entries()) {
    const get = (c: string) => row[keys.indexOf(c.toLowerCase())] ?? "";
    const fail = (column: string) => ({ rows: [], error: t("Row {row}: check \"{column}\".", { row: i + 2, column }) });
    const salary = Number(get("Salary").replace(/,/g, ""));
    const date = get("Start Date");
    if (!get("Full Name")) return fail("Full Name");
    if (!isEmail(get("Email"))) return fail("Email");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return fail("Start Date");
    if (!(salary > 0)) return fail("Salary");
    if (!["Active", "Resigned", "Terminated"].includes(get("Status"))) return fail("Status");
    if (!get("UID") || ids.has(get("UID"))) return fail("UID");
    if (!["Net", "Gross"].includes(get("Salary Type"))) return fail("Salary Type");
    if (get("Currency") !== "EGP") return fail("Currency");
    ids.add(get("UID"));
    rows.push({
      id: get("UID"), name: get("Full Name"), email: get("Email"), phone: "", status: get("Status") as EmployeeStatus,
      role: get("Job Title"), department: "-", salary, salaryType: get("Salary Type") as "Net" | "Gross",
      joinDate: date, insuranceNumber: get("Insurance Number"),
    });
  }
  return { rows };
}

export default function ImportDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const router = useRouter();
  const { employees, setPendingImport } = useAppData();
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { dialog.current?.showModal(); }, []);

  const pick = (f?: File) => {
    if (!f) return;
    const ok = /\.csv$/i.test(f.name) && f.size <= 5 * 1024 * 1024;
    setFile(ok ? f : null);
    setError(ok ? "" : t("Choose a CSV file up to 5MB."));
  };

  const preview = async () => {
    if (!file) return setError(t("Choose a CSV file first."));
    const result = readRows(await file.text(), employees, t);
    if (result.error) return setError(result.error);
    setPendingImport({ file: file.name, rows: result.rows });
    onClose();
    router.push("/dashboard/employees/import");
  };

  const cell = "whitespace-nowrap px-3 py-2 text-start text-xs leading-4";
  const shown = COLUMNS.slice(0, 5);

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="import-title" className="m-auto w-[calc(100%-2rem)] max-w-[672px] overflow-hidden rounded-2xl bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-gray-900/50 backdrop:backdrop-blur-xs">
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/50 px-6 py-4">
        <div>
          <h2 id="import-title" className="text-lg leading-7 font-bold">{t("Import Employees")}</h2>
          <p className="text-sm text-gray-500">{t("Upload a CSV file to bulk add employees")}</p>
        </div>
        <IconButton icon="x-mark" label={t("Close")} onClick={onClose} />
      </div>
      <div className="flex flex-col gap-6 p-6">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
          className="flex min-h-[172px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 text-center hover:border-orange-400 focus-within:border-orange-500"
        >
          <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600"><Icon name="cloud-arrow-up" className="w-6 h-6" /></span>
          <span className="max-w-full truncate text-sm font-medium">{file?.name ?? t("Click to upload or drag and drop")}</span>
          <span className="text-xs text-gray-500">{t("CSV files only (max 5MB)")}</span>
        </label>
        {error && <p role="alert" className="-mt-3 text-sm text-red-600">{error}</p>}
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium">{t("Required CSV Columns")}</h3>
            <button type="button" onClick={() => downloadCsv("employees-template.csv", [COLUMNS, SAMPLE])} className="flex items-center gap-1 text-xs font-medium text-orange-600 hover:underline">
              <Icon name="arrow-down-tray" className="w-3 h-3" strokeWidth={2} />{t("Download Template")}
            </button>
          </div>
          <div dir="ltr" className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 text-gray-500"><tr>{shown.map((c) => <th key={c} scope="col" className={`${cell} font-bold`}>{c}</th>)}</tr></thead>
                <tbody className="text-gray-600"><tr>{shown.map((c, i) => <td key={c} className={cell}>{SAMPLE[i]}</td>)}</tr></tbody>
              </table>
            </div>
            <p className="border-t border-gray-200 px-3 py-2 text-[10px] leading-[15px] text-gray-500">* Also required: UID, Job Title, Salary Type (Net/Gross), Currency, Insurance Number.</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50/50 px-6 py-4">
        <Button variant="outline" onClick={onClose} className="h-[38px] px-4 rounded-lg text-sm font-medium">{t("Cancel")}</Button>
        <Button variant="strong" onClick={preview} className="h-[38px] px-4 rounded-lg text-sm font-medium">{t("Upload & Preview")}<Icon name="arrow-right" className="flip-rtl w-4 h-4" strokeWidth={2} /></Button>
      </div>
    </dialog>
  );
}
