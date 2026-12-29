"use client";

import { WorkspaceList } from "@/app/components/workspace/Parts";
import { useAppData } from "@/app/context/AppDataContext";
import { useT } from "@/app/i18n/useT";

export default function BranchesPage() {
  const t = useT();
  const { branches } = useAppData();
  return (
    <WorkspaceList
      path="/dliver.io/Branches"
      title={t("dliver.io Branches")}
      search={t("Search for a branch")}
      addLabel={t("New Branch")}
      addHref="/branches/new"
      noun={t("This organization has no branches yet. Add one to get started.")}
      items={branches.map((name) => ({ name: t(name), href: "/dashboard" }))}
    />
  );
}
