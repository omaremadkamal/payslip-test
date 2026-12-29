"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ResetOnLeave from "@/app/components/ResetOnLeave";
import { PasswordInput } from "@/app/components/auth/AuthParts";
import { Field, FigmaIcon } from "@/app/components/ui";
import { useAppData } from "@/app/context/AppDataContext";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/app/i18n/useT";
import { authClient, authMessage } from "@/app/lib/auth-client";

const label = "text-sm leading-[21px] font-medium text-[#111418]";

function ResetPassword() {
  const { dir } = useLanguage();
  const t = useT();
  const router = useRouter();
  const { notify } = useAppData();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      password: password.length < 8 ? t("Must be at least 8 characters.") : undefined,
      confirm: confirm !== password || !confirm ? t("Passwords do not match.") : undefined,
    };
    setErrors(next);
    if (next.password || next.confirm) return;
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) return setErrors({ form: t("This reset link is invalid or has expired.") });
    setBusy(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setBusy(false);
    if (error) return setErrors({ form: t(authMessage(error)) });
    notify(t("Password changed. You can sign in now."));
    router.replace("/login");
  };

  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-[#f8f7f5] font-sans">
      <header className="flex h-[65px] items-center border-b border-[#f0f2f4] bg-white px-6 lg:px-[134px]">
        <Link href="/" className="text-xl leading-7 font-bold text-ink">Payroll Slips</Link>
      </header>
      <main className="flex flex-1 flex-col items-center px-4 py-10 lg:pt-[88px]">
        <div className="w-full max-w-[480px] overflow-hidden rounded-xl bg-white shadow-[0_4px_20px_rgb(0_0_0/0.05)]">
          <div className="flex h-32 items-center justify-center bg-brand-dark/10"><FigmaIcon name="reset-lock" width={72} height={76} /></div>
          <form noValidate onSubmit={submit} className="flex flex-col gap-6 p-6 sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h1 className="text-2xl leading-[30px] font-bold text-[#111418]">{t("Choose a new password")}</h1>
              <p className="text-base leading-6 text-[#617589]">{t("Your new password will sign you out on other devices.")}</p>
            </div>
            <Field label={t("New Password")} labelClass={label} hint={t("Must be at least 8 characters.")} error={errors.password}>
              {(id) => <PasswordInput id={id} autoComplete="new-password" value={password} onChange={setPassword} />}
            </Field>
            <Field label={t("Confirm New Password")} labelClass={label} error={errors.confirm}>
              {(id) => <PasswordInput id={id} autoComplete="new-password" value={confirm} onChange={setConfirm} />}
            </Field>
            {errors.form && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{errors.form}</p>}
            <button type="submit" disabled={busy} className="h-12 rounded-lg bg-brand text-base font-bold text-white hover:bg-brand-dark disabled:opacity-60">{t("Save New Password")}</button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default function ResetPasswordPage() {
  return <ResetOnLeave><ResetPassword /></ResetOnLeave>;
}
