"use client";

import React, { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { fromGross, fromNet, money, PAYROLL_RULES } from "@/app/lib/payroll";
import { BarPage, Button, Card, Field, Icon, IconName, Input, Segmented, Select } from "@/app/components/ui";

const start = { amount: "15000", type: "Gross" as "Net" | "Gross", currency: "EGP", rate: "", status: "full" };

function simulate(f: typeof start) {
  const amount = Number(f.amount) * (f.currency === "USD" ? Number(f.rate) || PAYROLL_RULES.usdRate : 1);
  const insured = f.status === "full";
  return { ...(f.type === "Net" ? fromNet : fromGross)(amount, insured), medical: insured ? PAYROLL_RULES.companyMedical : 0 };
}

function Line({ icon, tone, title, note, children }: { icon: IconName; tone: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-gray-50 px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone}`}><Icon name={icon} className="w-4 h-4" /></span>
        <div><p className="text-sm leading-5 font-bold">{title}</p>{note && <p className="text-xs leading-4 text-gray-400">{note}</p>}</div>
      </div>
      <div className="ms-auto text-base leading-6 font-bold">{children}</div>
    </div>
  );
}

export default function CalculatorPage() {
  const t = useT();
  const [form, setForm] = useState(start);
  const [result, setResult] = useState(() => simulate(start));
  const [error, setError] = useState("");
  const set = (patch: Partial<typeof start>) => setForm((f) => ({ ...f, ...patch }));
  const egp = t("EGP");
  const minus = (n: number, d = 0) => (Math.round(n * 100) ? `-${money(n, d)}` : money(0, d));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(Number(form.amount) > 0)) return setError(t("Enter a salary above zero."));
    if (form.rate && !(Number(form.rate) > 0)) return setError(t("Enter a rate above zero."));
    setError("");
    setResult(simulate(form));
  };

  const deductions = result.employeeInsurance + result.tax;
  const total = result.gross + result.companyInsurance + result.medical;
  const cards: { icon: IconName; tone: string; label: string; value: string; color: string; unit: string; note?: string }[] = [
    { icon: "banknotes", tone: "bg-blue-50 text-blue-600", label: "Gross Salary", value: money(result.gross), color: "", unit: "text-gray-500" },
    { icon: "minus-circle", tone: "bg-red-50 text-red-600", label: "Total Deductions", value: minus(deductions), color: "text-red-600", unit: "text-red-400", note: "Taxes + Emp. Insurance" },
    { icon: "wallet", tone: "bg-orange-50 text-orange-600", label: "Net Salary", value: money(result.net), color: "text-orange-600", unit: "text-orange-600", note: "Take-home amount" },
  ];
  const costs: [string, string][] = [
    ["Gross Salary", money(result.gross)],
    [t("Social Insurance (Company Share {rate}%)", { rate: PAYROLL_RULES.companyInsuranceRate * 100 }), `+${money(result.companyInsurance)}`],
    ["Medical Insurance (Company)", `+${money(result.medical)}`],
  ];

  return (
    <BarPage title={t("Payroll Calculator (Sandbox)")} badge={<span className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs leading-4 font-bold text-amber-700">{t("Simulation Mode")}</span>}>
      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-5 text-blue-600">
        <Icon name="information-circle" className="mt-0.5 w-5 h-5" />
        <div>
          <p className="font-bold text-blue-800">{t("About this Sandbox")}</p>
          <p className="mt-1">{t("Use this calculator to forecast payroll costs and simulate salary scenarios. Calculations here")} <b>{t("do not affect any employee records or actual payroll data")}</b>.</p>
        </div>
      </div>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[341fr_715fr]">
        <Card className="p-6 lg:pb-10">
          <h2 className="flex items-center gap-2 text-lg leading-7 font-bold"><Icon name="adjustments-horizontal" className="w-5 h-5 text-orange-600" />{t("Input Parameters")}</h2>
          <form noValidate onSubmit={submit} className="mt-6 flex flex-col gap-5">
            <Field label={t("Salary Amount")} error={error}>
              {(id) => (
                <span className="relative block">
                  <Input id={id} type="number" min="0" className="pe-24 font-bold" value={form.amount} onChange={(e) => set({ amount: e.target.value })} />
                  <span className="absolute inset-y-px end-0 flex items-center border-s border-gray-100">
                    <select aria-label={t("Currency")} value={form.currency} onChange={(e) => set({ currency: e.target.value })} className="h-full rounded-e-xl bg-transparent px-3 text-xs font-bold text-gray-600">
                      <option value="EGP">{egp}</option>
                      <option value="USD">USD</option>
                    </select>
                  </span>
                </span>
              )}
            </Field>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm leading-5 font-medium text-gray-700">{t("Salary Type")}</span>
              <Segmented label={t("Salary Type")} className="h-[46px]" value={form.type} onChange={(type) => set({ type })} options={[{ value: "Net", label: t("Net") }, { value: "Gross", label: t("Gross") }]} />
            </div>
            <Field label={t("Custom Exchange Rate")} hint={t("Leave empty to use the default ({rate})", { rate: PAYROLL_RULES.usdRate.toFixed(2) })}>
              {(id) => (
                <span dir="ltr" className="relative block">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm text-gray-400">1 USD =</span>
                  <Input id={id} type="number" min="0" step="0.01" placeholder={t("Default")} className="pl-20 pr-14" value={form.rate} onChange={(e) => set({ rate: e.target.value })} />
                  <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium">{egp}</span>
                </span>
              )}
            </Field>
            <hr className="border-gray-100" />
            <Field label={t("Employment Status")}>
              {(id) => (
                <Select id={id} value={form.status} onChange={(e) => set({ status: e.target.value })}>
                  <option value="full">{t("Active (Full Insurance)")}</option>
                  <option value="none">{t("No Social Insurance")}</option>
                </Select>
              )}
            </Field>
            <Button type="submit" variant="strong" icon="calculator" className="h-12 rounded-xl text-base font-bold">{t("Calculate Simulation")}</Button>
            <Button variant="outline" onClick={() => { setForm(start); setResult(simulate(start)); setError(""); }} className="h-[50px] rounded-xl text-base font-bold">{t("Reset")}</Button>
          </form>
        </Card>

        <div className="flex min-w-0 flex-col gap-6" aria-live="polite">
          <div className="grid gap-4 sm:grid-cols-3">
            {cards.map((c) => (
              <Card key={c.label} className="p-5 sm:min-h-[174px]">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.tone}`}><Icon name={c.icon} /></span>
                <p className="mt-4 text-sm leading-5 font-medium text-gray-500">{t(c.label)}</p>
                <p className={`mt-1 text-2xl leading-8 font-bold ${c.color}`}><bdi>{c.value}</bdi> <span className={`text-sm font-medium ${c.unit}`}>{egp}</span></p>
                {c.note && <p className="mt-1 text-xs leading-4 text-gray-400">{t(c.note)}</p>}
              </Card>
            ))}
          </div>
          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-6 sm:px-6">
              <h2 className="text-base leading-6 font-bold">{t("Detailed Breakdown")}</h2>
              <p className="text-xs font-medium text-gray-400">{t("Based on {year} Regulations", { year: PAYROLL_RULES.year })}</p>
            </div>
            <Line icon="banknotes" tone="bg-gray-100 text-gray-600" title={t("Base Salary (Gross)")}><bdi>{money(result.gross, 2)}</bdi> {egp}</Line>
            <Line icon="shield-check" tone="bg-blue-50 text-blue-600" title={t("Social Insurance (Employee Share)")} note={t("11% of Insurable Wage (Capped)")}><span className="text-red-600"><bdi>{minus(result.employeeInsurance, 2)}</bdi> {egp}</span></Line>
            <Line icon="building-office-2" tone="bg-red-50 text-red-600" title={t("Income Tax")} note={t("Tiered calculation after exemptions")}><span className="text-red-600"><bdi>{minus(result.tax, 2)}</bdi> {egp}</span></Line>
            <div className="bg-orange-50/30"><Line icon="wallet" tone="bg-orange-100 text-orange-600" title={t("Net Salary")}><span className="text-lg"><bdi>{money(result.net, 2)}</bdi> {egp}</span></Line></div>
          </Card>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-base leading-6 font-bold text-gray-700"><Icon name="building-office" className="w-4 h-4" />{t("Employer Cost Forecast")}</h2>
            <dl className="mt-4 flex flex-col gap-3 text-sm leading-5">
              {costs.map(([label, value]) => <div key={label} className="flex justify-between gap-4"><dt className="text-gray-500">{t(label)}</dt><dd className="font-medium whitespace-nowrap"><bdi>{value}</bdi> {egp}</dd></div>)}
              <div className="flex items-center justify-between gap-4 border-t border-gray-200 pt-3"><dt className="text-base font-bold text-gray-700">{t("Total Monthly Cost")}</dt><dd className="text-xl leading-7 font-bold whitespace-nowrap"><bdi>{money(total)}</bdi> {egp}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </BarPage>
  );
}
