"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "../../i18n/useT";
import { Icon } from "../ui";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: "nav-overview" },
  { label: "Employees", href: "/dashboard/employees", icon: "nav-people" },
  { label: "Payroll Runs", href: "/dashboard/payroll-runs", icon: "nav-play" },
  { label: "Payslips", href: "/dashboard/payslips", icon: "nav-mail" },
  { label: "Calculator", href: "/dashboard/calculator", icon: "nav-calculator" },
  { label: "Reports", href: "/dashboard/reports", icon: "nav-reports" },
  { label: "Team & Permissions", href: "/dashboard/team", icon: "nav-people" },
  { label: "Company Profile", href: "/dashboard/company", icon: "nav-building" },
  { label: "Settings", href: "/dashboard/settings", icon: "nav-settings" },
];

/** Uses the Figma icon as a mask so the active item can be tinted. */
function NavIcon({ name }: { name: string }) {
  const mask = `url(/icons/${name}.svg) center / 44px 44px no-repeat`;
  return <span aria-hidden="true" className="block w-11 h-11 shrink-0 bg-current" style={{ mask, WebkitMask: mask }} />;
}

function NavLinks({ labels, onNavigate }: { labels?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const t = useT();
  return (
    <ul className={labels ? "flex flex-col gap-1" : "flex flex-col gap-5"}>
      {navItems.map((item) => {
        const active =
          item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              aria-label={labels ? undefined : t(item.label)}
              title={labels ? undefined : t(item.label)}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
                active ? "text-brand" : "text-black hover:text-brand"
              } ${labels ? "gap-1 pe-4 hover:bg-orange-50" : ""}`}
            >
              <NavIcon name={item.icon} />
              {labels && t(item.label)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function DashboardSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <nav aria-label={t("Main menu")} className="no-print hidden w-[60px] shrink-0 border-e border-ink bg-white px-[7px] lg:block">
        <NavLinks />
      </nav>

      {open && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label={t("Close menu")} onClick={onClose} className="absolute inset-0 bg-gray-900/50" />
          <nav aria-label={t("Main menu")} className="absolute inset-y-0 start-0 w-[260px] max-w-[85vw] overflow-y-auto bg-white p-3 shadow-xl">
            <div className="flex justify-end">
              <button type="button" autoFocus aria-label={t("Close menu")} onClick={onClose} className="p-2 text-gray-500">
                <Icon name="x-mark" className="w-6 h-6" />
              </button>
            </div>
            <NavLinks labels onNavigate={onClose} />
          </nav>
        </div>
      )}
    </>
  );
}
