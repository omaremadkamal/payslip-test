"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "../../i18n/useT";
import { useAppData } from "../../context/AppDataContext";
import { Employee, EmployeeStatus } from "../../lib/data";
import { Button, Card, Field, Icon, Input, isEmail, PageBody, Segmented, Select } from "../ui";

export default function EmployeeForm({ employee }: { employee?: Employee }) {
  const t = useT();
  const router = useRouter();
  const { employees, setEmployees, notify } = useAppData();
  const [form, setForm] = useState({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    phone: employee?.phone ?? "",
    joinDate: employee?.joinDate ?? "",
    id: employee?.id ?? "",
    role: employee?.role ?? "",
    status: employee?.status ?? ("Active" as EmployeeStatus),
    salary: employee ? String(employee.salary) : "",
    salaryType: employee?.salaryType ?? ("Net" as Employee["salaryType"]),
    insuranceNumber: employee?.insuranceNumber ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = t("This field is required.");
    if (!isEmail(form.email)) next.email = t("Enter a valid email address.");
    if (!(Number(form.salary) > 0)) next.salary = t("Enter a salary above zero.");
    if (!employee && form.id && employees.some((x) => x.id === form.id.trim())) next.id = t("This ID is already used.");
    setErrors(next);
    if (Object.keys(next).length) return;

    let id = form.id.trim();
    for (let n = employees.length + 1; !id; n++) {
      const candidate = `EMP-${new Date().getFullYear()}-${String(n).padStart(3, "0")}`;
      if (!employees.some((x) => x.id === candidate)) id = candidate;
    }
    const saved: Employee = {
      department: "-", ...employee, ...form, id, name: form.name.trim(), email: form.email.trim(), salary: Number(form.salary),
    };
    setEmployees((list) => (employee ? list.map((x) => (x.id === employee.id ? saved : x)) : [saved, ...list]));
    notify(t(employee ? "Changes saved." : "Employee added."));
    router.push("/dashboard/employees");
  };

  return (
    <PageBody className="max-w-[864px]! sm:px-4! lg:pt-16!">
      <h1 className="sr-only">{t(employee ? "Edit Employee" : "Add Employee")}</h1>
      <form noValidate onSubmit={submit} className="flex flex-col gap-8">
        <Card className="p-5 sm:p-8">
          <h2 className="text-lg leading-7 font-bold">{t("Personal Information")}</h2>
          <p className="mt-1 text-sm text-gray-500">{t("Basic details about the employee.")}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field label={t("Full Name")} required className="sm:col-span-2" error={errors.name}>
              {(id) => <Input id={id} placeholder={t("e.g. Ahmed Hassan")} value={form.name} onChange={(e) => set({ name: e.target.value })} />}
            </Field>
            <Field label={t("Email Address")} required error={errors.email}>
              {(id) => <Input id={id} type="email" placeholder={t("e.g. ahmed@company.com")} value={form.email} onChange={(e) => set({ email: e.target.value })} />}
            </Field>
            <Field label={t("Phone Number")}>
              {(id) => <Input id={id} type="tel" placeholder={t("e.g. +20 123 456 7890")} value={form.phone} onChange={(e) => set({ phone: e.target.value })} />}
            </Field>
            <Field label={t("Date of Joining")}>
              {(id) => <Input id={id} type="date" value={form.joinDate} onChange={(e) => set({ joinDate: e.target.value })} />}
            </Field>
            <Field label={t("Unique ID (UID)")} error={errors.id}>
              {(id) => <Input id={id} readOnly={!!employee} className="bg-gray-50!" placeholder={t("Auto-generated if empty")} value={form.id} onChange={(e) => set({ id: e.target.value })} />}
            </Field>
          </div>
        </Card>

        <Card className="p-5 sm:p-8 sm:px-6">
          <h2 className="text-lg leading-7 font-bold">{t("Employment & Financial")}</h2>
          <p className="mt-1 text-sm text-gray-500">{t("Salary, position, and insurance details.")}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field label={t("Job Title")}>
              {(id) => <Input id={id} placeholder={t("e.g. Senior Software Engineer")} value={form.role} onChange={(e) => set({ role: e.target.value })} />}
            </Field>
            <Field label={t("Employment Status")}>
              {(id) => (
                <Select id={id} value={form.status} onChange={(e) => set({ status: e.target.value as EmployeeStatus })}>
                  {["Active", "Resigned", "Terminated"].map((s) => <option key={s} value={s}>{t(s)}</option>)}
                </Select>
              )}
            </Field>
            <hr className="my-2 border-gray-100 sm:col-span-2" />
            <Field label={t("Salary Amount")} required error={errors.salary}>
              {(id) => (
                <span className="relative block">
                  <Input id={id} type="number" min="0" step="0.01" placeholder="0.00" className="pe-16" value={form.salary} onChange={(e) => set({ salary: e.target.value })} />
                  <span className="pointer-events-none absolute inset-y-px end-0 flex items-center border-s border-gray-100 px-4 text-xs font-medium text-gray-600">{t("EGP")}</span>
                </span>
              )}
            </Field>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm leading-5 font-medium text-gray-700">{t("Salary Type")}</span>
              <Segmented label={t("Salary Type")} value={form.salaryType} onChange={(salaryType) => set({ salaryType })} options={[{ value: "Net", label: t("Net Salary") }, { value: "Gross", label: t("Gross Salary") }]} />
            </div>
            <Field label={t("Insurance Number")} className="sm:col-span-2">
              {(id) => <Input id={id} placeholder={t("e.g. 987654321")} value={form.insuranceNumber} onChange={(e) => set({ insuranceNumber: e.target.value })} />}
            </Field>
          </div>
          <div className="mt-8 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-5 text-blue-600">
            <Icon name="information-circle" className="mt-0.5 w-5 h-5" />
            <div>
              <p className="font-bold text-blue-800">{t("Exchange Rate Notice")}</p>
              <p className="mt-0.5">{t("If a foreign currency (USD, EUR) is selected, you will be asked to provide the manual exchange rate during the Payroll Run calculation.")}</p>
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap justify-end gap-3 pb-12">
          <Button variant="outline" href="/dashboard/employees" className="h-[46px] px-6 rounded-xl text-sm font-bold">{t("Cancel")}</Button>
          <Button variant="strong" type="submit" className="h-[46px] px-6 rounded-xl text-sm font-bold">{t(employee ? "Save Changes" : "Add Employee")}</Button>
        </div>
      </form>
    </PageBody>
  );
}
