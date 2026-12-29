import StatCards from "@/app/components/dashboard/StatCards";
import PayrollBreakdown from "@/app/components/dashboard/PayrollBreakdown";
import PayrollTrend from "@/app/components/dashboard/PayrollTrend";
import EmployeesStatus from "@/app/components/dashboard/EmployeesStatus";
import PayrollRunStatus from "@/app/components/dashboard/PayrollRunStatus";

export default function DashboardPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1408px] grid-cols-1 gap-6 p-4 sm:p-6 lg:ps-11">
      <h1 className="sr-only">Overview</h1>
      <StatCards />
      <div className="grid gap-6 xl:grid-cols-2">
        <PayrollBreakdown />
        <PayrollTrend />
      </div>
      <div className="grid gap-6 xl:grid-cols-[866fr_421fr]">
        <EmployeesStatus />
        <PayrollRunStatus />
      </div>
    </div>
  );
}
