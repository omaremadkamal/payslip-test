import RequireUser from "@/app/components/auth/RequireUser";
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <RequireUser><DashboardShell>{children}</DashboardShell></RequireUser>;
}
