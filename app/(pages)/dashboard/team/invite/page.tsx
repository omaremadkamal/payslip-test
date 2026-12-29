"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { ALL_PERMISSIONS } from "@/app/lib/data";
import { BarPage, Button, Card, Field, Input, isEmail } from "@/app/components/ui";

function InvitePageContent() {
  const t = useT();
  const router = useRouter();
  const { members, setMembers, notify } = useAppData();
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [permissions, setPermissions] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ email?: string; permissions?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim().toLowerCase();
    const next: typeof errors = {};
    if (!isEmail(address)) next.email = t("Enter a valid email address.");
    else if (members.some((m) => m.email === address)) next.email = t("This person is already on the team.");
    if (!permissions.length) next.permissions = t("Choose at least one permission.");
    setErrors(next);
    if (Object.keys(next).length) return;
    setMembers((l) => [...l, { email: address, name: address.split("@")[0], jobTitle: title.trim() || "-", permissions, status: "Invited", lastActive: "-" }]);
    notify(t("Member added. Invitation emails are not connected yet."));
    router.push("/dashboard/team");
  };

  return (
    <BarPage title={t("Invite New Member")}>
      <Card className="max-w-[672px] p-5 sm:p-8 sm:pb-12">
        <h2 className="text-lg leading-7 font-bold">{t("Invitation Details")}</h2>
        <form noValidate onSubmit={submit} className="mt-6 flex flex-col gap-6">
          <Field label={t("Email Address")} gap="gap-1" hint={t("We'll send an invitation link to this email address.")} error={errors.email}>
            {(id) => <Input id={id} type="email" className="h-11! rounded-lg!" placeholder="colleague@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />}
          </Field>
          <Field label={t("Job Title")} gap="gap-1">
            {(id) => <Input id={id} className="h-11! rounded-lg!" placeholder={t("e.g. Senior Accountant")} value={title} onChange={(e) => setTitle(e.target.value)} />}
          </Field>
          <fieldset>
            <legend className="mb-3 text-sm leading-5 font-medium text-gray-700">{t("Permissions")}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {ALL_PERMISSIONS.map((p) => (
                <label key={p} className="flex min-h-[46px] items-center gap-3 rounded-lg border border-gray-200 px-3 text-sm font-medium text-gray-700 has-checked:border-orange-500 has-checked:bg-orange-50">
                  <input type="checkbox" className="h-4 w-4 shrink-0" checked={permissions.includes(p)} onChange={() => setPermissions((l) => (l.includes(p) ? l.filter((x) => x !== p) : [...l, p]))} />
                  {t(p)}
                </label>
              ))}
            </div>
            {errors.permissions ? <p role="alert" className="mt-2 text-xs text-red-600">{errors.permissions}</p> : <p className="mt-2 text-xs text-gray-500">{t("Grant specific access rights to define what this member can view and manage within the organization.")}</p>}
          </fieldset>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" href="/dashboard/team" className="h-9 px-4 rounded-lg text-sm font-medium border-transparent!">{t("Cancel")}</Button>
            <Button type="submit" className="h-9 px-6 rounded-lg text-sm font-bold">{t("Send Invitation")}</Button>
          </div>
        </form>
      </Card>
    </BarPage>
  );
}

export default function InvitePage() {
  return <ResetOnLeave><InvitePageContent /></ResetOnLeave>;
}
