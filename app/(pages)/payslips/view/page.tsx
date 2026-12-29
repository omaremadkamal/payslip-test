"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { formatDate, sampleEmployees, samplePayslips } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import { Button, Icon } from "@/app/components/ui";

function Item({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs leading-4 text-gray-400">{label}</dt><dd className="text-sm leading-5 font-medium">{value}</dd></div>;
}

function Lines({ title, dot, rows, total, tone }: { title: string; dot: string; rows: [string, number][]; total: string; tone: string }) {
  const t = useT();
  return (
    <section>
      <h3 className="flex items-center gap-2 text-sm leading-5 font-bold"><span className={`h-2 w-2 rounded-full ${dot}`} />{title}</h3>
      <table className="mt-4 w-full text-sm">
        <thead><tr className="h-9 border-b border-gray-100 text-gray-500"><th className="text-start font-medium">{t("Description")}</th><th className="text-end font-medium">{t("Amount")}</th></tr></thead>
        <tbody>{rows.map(([label, amount]) => <tr key={label} className="h-[45px] border-t border-gray-50"><td className="text-gray-700">{t(label)}</td><td className="text-end font-medium">{money(amount, 2)}</td></tr>)}</tbody>
        <tfoot><tr className="h-[45px] border-t border-gray-200 font-bold"><td>{total}</td><td className={`text-end ${tone}`}>{money(rows.reduce((s, r) => s + r[1], 0), 2)}</td></tr></tfoot>
      </table>
    </section>
  );
}

function Payslip() {
  const t = useT();
  const { dir, language } = useLanguage();
  const params = useSearchParams();
  const slip = samplePayslips.find((s) => s.id === params.get("id")) ?? samplePayslips[0];
  const employee = sampleEmployees.find((e) => e.id === slip.employeeId);
  const print = params.get("print") === "1";
  useEffect(() => { if (print) window.print(); }, [print]);

  // The sample payslip in the design has fixed proportions, so other employees scale from it.
  const k = slip.net / 25000;
  const earnings: [string, number][] = [["Basic Salary", 32500 * k], ["Performance Bonus", 2500 * k], ["Remote Allowance", 1000 * k]];
  const deductions: [string, number][] = [["Income Tax", 6500 * k], ["Social Insurance", 4500 * k]];
  const heading = "text-xs leading-4 font-semibold uppercase tracking-wide text-gray-500";
  const summary: [string, string][] = [["Pay Date", formatDate(slip.date, language)], ["Pay Period", "Dec 01 - Dec 31"], ["Payment Method", t("Bank Transfer (*8842)")]];

  return (
    <main dir={dir} className="min-h-screen bg-gray-100 px-4 py-6 font-sans text-gray-900 sm:py-10 print:bg-white print:p-0">
      <div className="mx-auto flex w-full max-w-[896px] flex-col gap-6">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <Link href="/dashboard/payslips" className="flex items-center gap-2 text-base text-gray-500 hover:text-gray-900"><Icon name="arrow-left" className="flip-rtl w-5 h-5" />{t("Back to Payslips")}</Link>
          <div className="flex gap-3">
            <Button variant="outline" icon="printer" onClick={() => window.print()} className="h-[42px] px-4 rounded-lg text-base font-medium">{t("Print")}</Button>
            <Button variant="strong" icon="arrow-down-tray" onClick={() => window.print()} className="h-[42px] px-4 rounded-lg text-base font-medium">{t("Download PDF")}</Button>
          </div>
        </div>
        <article className="flex flex-col gap-12 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-12 print:gap-8 print:border-0 print:p-0 print:shadow-none">
          <header className="flex flex-wrap items-start justify-between gap-6">
            <div className="text-sm leading-5 text-gray-500">
              <p className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-lg font-bold text-white">PS</span><span className="text-2xl leading-8 font-bold text-gray-900">Payroll Slips</span></p>
              <p className="mt-2">dliver.io Inc.</p>
              <p>{t("Cairo, Egypt")}</p>
            </div>
            <div className="sm:text-end">
              <h1 className="text-3xl leading-9 font-bold">{t("Payslip")}</h1>
              <p className="mt-1 text-lg leading-7 font-medium text-orange-600">{t(slip.month)}</p>
              <p className="mt-1 text-xs text-gray-400">{t("Ref")}: {slip.id}</p>
            </div>
          </header>
          <div className="grid gap-8 border-b border-gray-100 pb-12 md:grid-cols-2 md:gap-12 print:grid-cols-2">
            <section>
              <h2 className={heading}>{t("Employee Details")}</h2>
              <p className="mt-4 text-xl leading-7 font-bold">{slip.name}</p>
              <p className="text-base leading-6 text-gray-500">{t(slip.role)}</p>
              <dl className="mt-3 grid grid-cols-2 gap-4">
                <Item label={t("Employee ID")} value={slip.employeeId} />
                <Item label={t("Department")} value={t(slip.department)} />
                <Item label={t("Join Date")} value={formatDate(slip.joinDate, language)} />
                <Item label={t("Insurance No.")} value={`#${employee?.insuranceNumber ?? "-"}`} />
              </dl>
            </section>
            <section>
              <h2 className={heading}>{t("Pay Summary")}</h2>
              <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50 p-6">
                <div className="flex items-end justify-between"><span className="text-base font-medium text-gray-600">{t("Net Pay")}</span><span className="text-3xl leading-9 font-bold text-orange-600">{money(slip.net, 2)}</span></div>
                <p className="mt-2 text-end text-xs font-medium text-gray-400">{t("Egyptian Pound (EGP)")}</p>
                <dl className="mt-3 flex flex-col gap-2 border-t border-gray-200 pt-4 text-sm leading-5">
                  {summary.map(([a, b]) => <div key={a} className="flex justify-between gap-3"><dt className="text-gray-500">{t(a)}</dt><dd className="font-medium"><bdi>{b}</bdi></dd></div>)}
                </dl>
              </div>
            </section>
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 print:grid-cols-2">
            <Lines title={t("Earnings")} dot="bg-emerald-500" rows={earnings} total={t("Total Earnings")} tone="text-emerald-600" />
            <Lines title={t("Deductions")} dot="bg-red-500" rows={deductions} total={t("Total Deductions")} tone="text-red-600" />
          </div>
          <footer className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm leading-5 text-gray-500">
            <Icon name="information-circle" className="mt-0.5 w-5 h-5 text-gray-400" />
            <p>{t("This payslip is computer generated and requires no signature. For any queries regarding this payslip, please contact the HR department at")} <a href="mailto:hr@dliver.io" className="text-orange-600">hr@dliver.io</a>.</p>
          </footer>
        </article>
      </div>
    </main>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Payslip /></Suspense>;
}
