"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAppData } from "../../context/AppDataContext";
import { useT } from "../../i18n/useT";
import { Employee } from "../../lib/data";
import { Button, PageBody } from "../ui";

function Lookup({ children }: { children: (employee: Employee) => React.ReactNode }) {
  const id = useSearchParams().get("id");
  const { employees } = useAppData();
  const t = useT();
  const employee = id ? employees.find((e) => e.id === id) : employees[0];
  if (!employee)
    return (
      <PageBody className="text-center">
        <h1 className="text-xl font-bold">{t("Employee not found")}</h1>
        <Button href="/dashboard/employees" className="mt-6 h-10 px-4 rounded-xl text-sm font-medium">{t("Back to employees")}</Button>
      </PageBody>
    );
  return children(employee);
}

/** Reads ?id= from the address and passes the matching employee on. */
export default function EmployeeFromUrl(props: { children: (employee: Employee) => React.ReactNode }) {
  return <Suspense fallback={null}><Lookup {...props} /></Suspense>;
}
