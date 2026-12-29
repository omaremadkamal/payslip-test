"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import EmployeeForm from "@/app/components/employees/EmployeeForm";
import EmployeeFromUrl from "@/app/components/employees/EmployeeFromUrl";

function PageContent() {
  return <EmployeeFromUrl>{(employee) => <EmployeeForm key={employee.id} employee={employee} />}</EmployeeFromUrl>;
}

export default function Page() {
  return <ResetOnLeave><PageContent /></ResetOnLeave>;
}
