"use client";

import { WorkspaceList } from "@/app/components/workspace/Parts";
import { useAppData } from "@/app/context/AppDataContext";
import { useT } from "@/app/i18n/useT";

export default function OrganizationsPage() {
  const t = useT();
  const { organizations, branches } = useAppData();
  return (
    <WorkspaceList
      path="/Your Organizations"
      title={t("Your Organizations")}
      subtitle={t("Manage and access your company payroll workspaces.")}
      search={t("Search for an organization")}
      addLabel={t("New Organization")}
      addHref="/organizations/new"
      noun={t("You have no organizations yet. Create one to get started.")}
      items={organizations.map((name) => ({
        name,
        detail: t("{n} Branches", { n: name === "dliver.io" ? branches.length : 0 }),
        href: "/branches",
      }))}
    />
  );
}
