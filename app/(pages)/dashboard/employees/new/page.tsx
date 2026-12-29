import ResetOnLeave from "@/app/components/ResetOnLeave";
import EmployeeForm from "@/app/components/employees/EmployeeForm";

function PageContent() {
  return <EmployeeForm />;
}

export default function Page() {
  return <ResetOnLeave><PageContent /></ResetOnLeave>;
}
