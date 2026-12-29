"use client";

import React from "react";
import Link from "next/link";
import { useT } from "@/app/i18n/useT";
import { useLanguage } from "@/app/context/LanguageContext";
import { Employee, formatDate, samplePayslips } from "@/app/lib/data";
import { money } from "@/app/lib/payroll";
import { Avatar, Button, Card, Icon, IconButton, IconName, Pill, statusTone } from "@/app/components/ui";
import EmployeeFromUrl from "@/app/components/employees/EmployeeFromUrl";

function Section({ icon, title, action, children }: { icon: IconName; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 px-6 py-4">
        <h2 className="flex items-center gap-2 text-sm leading-5 font-bold"><Icon name={icon} className="w-4 h-4 text-gray-400" />{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs leading-4 font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm leading-5 font-bold break-words">{children || "-"}</dd>
    </div>
  );
}

function Profile({ e }: { e: Employee }) {
  const t = useT();
  const { language } = useLanguage();
  const slip = samplePayslips.find((s) => s.employeeId === e.id);
  const grid = "grid gap-x-12 gap-y-6 p-6 sm:grid-cols-2";
  return (
    <div className="mx-auto w-full max-w-[1152px] lg:pt-16">
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <IconButton icon="arrow-left" label={t("Back to employees")} href="/dashboard/employees" className="flip-rtl text-gray-500 hover:bg-gray-100" />
          <Avatar name={e.name} />
          <div>
            <h1 className="text-lg leading-[23px] font-bold">{e.name}</h1>
            <p className="text-xs leading-4 text-gray-500">{t("UID")}: {e.id}</p>
          </div>
          <Pill tone={statusTone[e.status]}>{t(e.status)}</Pill>
        </div>
        <Button variant="outline" icon="pencil-square" href={`/dashboard/employees/edit?id=${e.id}`}>{t("Edit Employee")}</Button>
      </div>
      <div className="bg-gray-50/50 px-4 py-6 sm:p-8">
        <div className="mx-auto flex max-w-[960px] flex-col gap-6">
          <Section icon="user" title={t("Personal Information")}>
            <dl className={grid}>
              <Item label={t("Full Name")}>{e.name}</Item>
              <Item label={t("Email Address")}>{e.email}</Item>
              <Item label={t("Phone Number")}><bdi dir="ltr">{e.phone}</bdi></Item>
              <Item label={t("Date of Joining")}>{formatDate(e.joinDate, language)}</Item>
            </dl>
          </Section>
          <Section icon="briefcase" title={t("Employment & Financial")}>
            <dl className={grid}>
              <Item label={t("Job Title")}>{t(e.role)}</Item>
              <Item label={t("Department")}>{t(e.department)}</Item>
              <Item label={t("Salary")}>
                <span className="flex items-center gap-2"><span className="text-lg leading-7">{money(e.salary)} {t("EGP")}</span><Pill tone="gray" className="rounded px-2 py-0.5 font-medium">{t(`${e.salaryType} Salary`)}</Pill></span>
              </Item>
              <Item label={t("Insurance Number")}>{e.insuranceNumber}</Item>
            </dl>
          </Section>
          <Section icon="document-text" title={t("Recent Payslips")} action={<Link href="/dashboard/payslips" className="text-xs font-medium text-orange-600 hover:underline">{t("View All")}</Link>}>
            {slip ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="border-b border-gray-100 bg-gray-50 text-xs text-gray-500">
                    <tr className="h-10 [&>th]:px-6 [&>th]:text-start [&>th]:font-medium"><th>{t("Month")}</th><th>{t("Net Pay")}</th><th>{t("Status")}</th><th className="text-end!">{t("Action")}</th></tr>
                  </thead>
                  <tbody>
                    <tr className="h-[45px] [&>td]:px-6">
                      <td>{t(slip.month)}</td>
                      <td className="font-medium">{money(slip.net)} {t("EGP")}</td>
                      <td><Pill tone="green" className="rounded px-2 py-0.5 text-[10px]! font-medium">{t("Paid")}</Pill></td>
                      <td className="text-end"><IconButton icon="eye" label={t("View payslip")} href={`/payslips/view?id=${slip.id}`} /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : <p className="p-6 text-sm text-gray-500">{t("No payslips yet.")}</p>}
          </Section>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return <EmployeeFromUrl>{(employee) => <Profile e={employee} />}</EmployeeFromUrl>;
}
