"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/app/i18n/useT";
import { authClient, authMessage } from "@/app/lib/auth-client";
import { Field, FigmaIcon, Input, isEmail } from "@/app/components/ui";

function ForgotPasswordPageContent() {
  const { dir } = useLanguage();
  const t = useT();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const valid = isEmail(email);
    setError(valid ? "" : t("Enter a valid email address."));
    if (!valid) return;
    setBusy(true);
    const result = await authClient.requestPasswordReset({ email: email.trim(), redirectTo: "/reset-password" });
    setBusy(false);
    if (result.error) setError(t(authMessage(result.error)));
    else setSent(true);
  };

  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-[#f8f7f5] font-sans">
      <header className="flex h-[65px] items-center border-b border-[#f0f2f4] bg-white px-6 lg:px-[134px]">
        <Link href="/" className="text-xl leading-7 font-bold text-ink">Payroll Slips</Link>
      </header>
      <main className="flex flex-1 flex-col items-center px-4 py-10 lg:pt-[88px]">
        <div className="w-full max-w-[480px] overflow-hidden rounded-xl bg-white shadow-[0_4px_20px_rgb(0_0_0/0.05)]">
          <div className="flex h-32 items-center justify-center bg-brand-dark/10">
            <FigmaIcon name="reset-lock" width={72} height={76} />
          </div>
          <form noValidate onSubmit={submit} className="flex flex-col gap-6 p-6 pb-7 sm:p-8 sm:pb-7">
            <div className="flex flex-col gap-2.5">
              <h1 className="text-2xl leading-[30px] font-bold text-[#111418]">{t("Forgot Password?")}</h1>
              <p className="text-base leading-6 text-[#617589]">{t("No worries! Enter the email address associated with your account, and we'll send you a link to reset your password.")}</p>
            </div>
            <Field label={t("Work Email Address")} labelClass="text-sm leading-[21px] font-medium text-[#111418]" gap="gap-2.5" error={error}>
              {(id) => <Input id={id} type="email" autoComplete="email" size="lg" className="h-14! border-[#dbe0e6]" placeholder={t("e.g. name@company.com")} value={email} onChange={(e) => setEmail(e.target.value)} />}
            </Field>
            {sent && <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{t("If an account uses this email, a reset link is on its way.")}</p>}
            <button type="submit" disabled={busy} className="mt-2 h-12 rounded-lg bg-brand text-base font-bold text-white hover:bg-brand-dark disabled:opacity-60">{t("Send Reset Link")}</button>
            <Link href="/login" className="mx-auto flex items-center gap-2 text-sm font-bold text-[#111418]">
              <FigmaIcon name="arrow-left-dark" width={20} height={24} className="flip-rtl" />
              {t("Return to Login")}
            </Link>
          </form>
        </div>
        <p className="mt-6 text-sm text-[#617589]">
          {t("Having trouble?")} <Link href="/contact-us" className="font-medium text-brand">{t("Contact Support")}</Link>
        </p>
      </main>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return <ResetOnLeave><ForgotPasswordPageContent /></ResetOnLeave>;
}
