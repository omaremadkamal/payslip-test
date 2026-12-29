"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CompanyErrors, CompanyFields, emptyCompany, FormActions, FormCard, LogoAndColor, validateCompany, WorkspaceShell,
} from "@/app/components/workspace/Parts";
import { useAppData } from "@/app/context/AppDataContext";
import { useT } from "@/app/i18n/useT";

function NewOrganizationPageContent() {
  const t = useT();
  const router = useRouter();
  const { setOrganizations, notify } = useAppData();
  const [form, setForm] = useState(emptyCompany);
  const [errors, setErrors] = useState<CompanyErrors>({});

  const submit = () => {
    const next = validateCompany(form, t);
    setErrors(next);
    if (Object.keys(next).length) return;
    setOrganizations((list) => [...new Set([...list, form.name.trim()])]);
    notify(t("Organization created."));
    router.push("/organizations");
  };

  return (
    <WorkspaceShell path="/Your Organizations/Create New Organization">
      <FormCard
        title={t("Create New Organization")}
        subtitle={t("Enter your company details to set up a new payroll workspace.")}
        back={{ label: t("Back to Organizations"), href: "/organizations" }}
        onSubmit={submit}
      >
        <CompanyFields form={form} set={(p) => setForm((f) => ({ ...f, ...p }))} errors={errors} />
        <LogoAndColor form={form} set={(p) => setForm((f) => ({ ...f, ...p }))} />
        <FormActions secondary={{ label: t("Cancel"), href: "/organizations" }} primary={t("Create Organization")} />
      </FormCard>
    </WorkspaceShell>
  );
}

export default function NewOrganizationPage() {
  return <ResetOnLeave><NewOrganizationPageContent /></ResetOnLeave>;
}
