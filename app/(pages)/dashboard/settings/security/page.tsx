"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { Card, Field } from "@/app/components/ui";
import { authClient, authMessage } from "@/app/lib/auth-client";
import { PasswordInput } from "@/app/components/auth/AuthParts";
import SettingsCard from "@/app/components/settings/SettingsCard";

const label = "text-sm leading-5 font-bold text-gray-700";

function SecurityPageContent() {
  const t = useT();
  const { notify } = useAppData();
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const save = async () => {
    const e: Record<string, string> = {};
    if (!form.current) e.current = t("Enter your password.");
    if (form.next.length < 8) e.next = t("Must be at least 8 characters");
    if (!form.confirm || form.confirm !== form.next) e.confirm = t("Passwords do not match.");
    setErrors(e);
    if (Object.keys(e).length) return;
    const { error } = await authClient.changePassword({ currentPassword: form.current, newPassword: form.next, revokeOtherSessions: true });
    if (error) return setErrors({ current: t(authMessage(error)) });
    setForm({ current: "", next: "", confirm: "" });
    notify(t("Password changed. Other devices were signed out."));
  };

  return (
    <div className="flex flex-col gap-6">
      <SettingsCard title={t("Change Password")} subtitle={t("Ensure your account is using a long, random password to stay secure.")} action={t("Update Password")} onSubmit={save}>
        <div className="flex max-w-[464px] flex-col gap-4">
          <Field label={t("Current Password")} labelClass={label} gap="gap-1" error={errors.current}>
            {(id) => <PasswordInput id={id} size="md" autoComplete="current-password" value={form.current} onChange={(current) => setForm({ ...form, current })} />}
          </Field>
          <Field label={t("New Password")} labelClass={label} gap="gap-1" hint={t("Must be at least 8 characters")} error={errors.next}>
            {(id) => <PasswordInput id={id} size="md" autoComplete="new-password" value={form.next} onChange={(next) => setForm({ ...form, next })} />}
          </Field>
          <Field label={t("Confirm New Password")} labelClass={label} gap="gap-1" error={errors.confirm}>
            {(id) => <PasswordInput id={id} size="md" autoComplete="new-password" value={form.confirm} onChange={(confirm) => setForm({ ...form, confirm })} />}
          </Field>
        </div>
      </SettingsCard>
      <Card className="flex items-center justify-between gap-6 border-gray-200! p-5 sm:p-6">
        <div><h2 className="text-lg leading-7 font-bold">{t("Two-Factor Authentication")}</h2><p className="mt-1 text-sm text-gray-500">{t("Add an extra layer of security to your account by requiring a code when signing in.")}</p></div>
        {/* Stays off until a backend can really enforce it. */}
        <button type="button" role="switch" aria-checked={false} aria-label={t("Two-Factor Authentication")} onClick={() => notify(t("Two-factor authentication is not connected yet."))} className="h-5 w-10 shrink-0 rounded-full bg-gray-300">
          <span className="block h-5 w-5 rounded-full border-4 border-gray-300 bg-white" />
        </button>
      </Card>
    </div>
  );
}

export default function SecurityPage() {
  return <ResetOnLeave><SecurityPageContent /></ResetOnLeave>;
}
