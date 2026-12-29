"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { PageBody, PageTitle } from "@/app/components/ui";

const tabs = [
  ["My Profile", "/dashboard/settings"],
  ["Security & Login", "/dashboard/settings/security"],
  ["Notifications", "/dashboard/settings/notifications"],
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const t = useT();
  const pathname = usePathname();
  return (
    <PageBody>
      <PageTitle title={t("Account Settings")} subtitle={t("Manage your personal details and security.")} />
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[256px_minmax(0,800px)] lg:gap-8">
        <nav aria-label={t("Account Settings")} className="flex gap-1 overflow-x-auto lg:flex-col">
          {tabs.map(([label, href]) => {
            const active = pathname === href;
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`whitespace-nowrap rounded-md px-4 py-2.5 text-[15px] leading-[23px] ${active ? "bg-orange-50 font-bold text-orange-500" : "font-medium text-gray-600 hover:bg-gray-50"}`}>{t(label)}</Link>;
          })}
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </PageBody>
  );
}
