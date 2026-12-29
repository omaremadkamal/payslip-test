"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormActions, FormCard, WorkspaceShell } from "@/app/components/workspace/Parts";
import { Field, Input } from "@/app/components/ui";
import { useAppData } from "@/app/context/AppDataContext";
import { useT } from "@/app/i18n/useT";

const label = "text-[13px] leading-5 font-medium text-gray-700";

function NewBranchPageContent() {
  const t = useT();
  const router = useRouter();
  const { setBranches, notify } = useAppData();
  const [form, setForm] = useState({ name: "", address: "", phone: "" });
  const [tried, setTried] = useState(false);
  const missing = (value: string) => (tried && !value.trim() ? t("This field is required.") : undefined);

  const submit = () => {
    setTried(true);
    if (!form.name.trim() || !form.address.trim()) return;
    setBranches((list) => [...new Set([...list, form.name.trim()])]);
    notify(t("Branch added."));
    router.push("/branches");
  };

  return (
    <WorkspaceShell path="/dliver.io/Branches/Add New Branch">
      <FormCard
        title={t("Add New Branch")}
        subtitle={t("Create a new location for your organization.")}
        back={{ label: t("Back to Branches"), href: "/branches" }}
        onSubmit={submit}
      >
        <Field label={t("Branch Name")} required labelClass={label} gap="gap-1" error={missing(form.name)}>
          {(id) => <Input id={id} size="lg" placeholder={t("e.g. Cairo HQ")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        </Field>
        <Field label={t("Display Address")} required labelClass={label} gap="gap-1" error={missing(form.address)}>
          {(id) => <Input id={id} size="lg" placeholder={t("e.g. 123 Main St, New Cairo, Building 5")} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />}
        </Field>
        <Field label={t("Branch Phone Number")} labelClass={label} gap="gap-1">
          {(id) => <Input id={id} size="lg" type="tel" placeholder={t("e.g. +20 123 456 7890")} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />}
        </Field>
        <FormActions secondary={{ label: t("Cancel"), href: "/branches" }} primary={t("Add Branch")} />
      </FormCard>
    </WorkspaceShell>
  );
}

export default function NewBranchPage() {
  return <ResetOnLeave><NewBranchPageContent /></ResetOnLeave>;
}
