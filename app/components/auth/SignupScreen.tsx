"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useT } from "../../i18n/useT";
import { authClient, authMessage } from "../../lib/auth-client";
import { Field, Input, isEmail } from "../ui";
import { AuthShell, LegalLinks, PasswordInput } from "./AuthParts";

type Key = "first" | "second" | "email" | "password" | "confirm" | "terms" | "form";

export default function SignupScreen({ join = false }: { join?: boolean }) {
  const t = useT();
  const router = useRouter();
  const [form, setForm] = useState({ first: "", second: "", email: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [busy, setBusy] = useState(false);
  const set = (key: Key, value: string | boolean) => setForm((f) => ({ ...f, [key]: value }));
  const label = "text-sm leading-5 font-medium text-gray-700";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.first.trim()) next.first = t("This field is required.");
    if (!form.second.trim()) next.second = t("This field is required.");
    if (!isEmail(form.email)) next.email = t("Enter a valid email address.");
    if (form.password.length < 8) next.password = t("Must be at least 8 characters.");
    if (form.confirm !== form.password || !form.confirm) next.confirm = t("Passwords do not match.");
    if (!form.terms) next.terms = t("Please accept the terms to continue.");
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    const first = form.first.trim();
    const second = form.second.trim();
    const { error } = await authClient.signUp.email({
      name: join ? first : `${first} ${second}`,
      email: form.email.trim(),
      password: form.password,
      ...(join && { jobTitle: second }),
    });
    setBusy(false);
    if (error) return setErrors({ form: t(authMessage(error)) });
    router.push(join ? "/organizations" : "/onboarding");
  };

  return (
    <AuthShell
      variant="signup"
      title={t(join ? "Join your organization." : "100% Payroll Compliance with Egyptian Tax & Social Insurance Laws.")}
      description={t(
        join
          ? "Securely access your HR dashboard, manage payroll, and download slips. Your team is waiting for you."
          : "Automate salaries, taxes, and social insurance with guaranteed accuracy. Our dynamic engine updates instantly with the latest Egyptian regulations—no errors, no manual work.",
      )}
    >
      <div className="flex w-full max-w-[448px] flex-col gap-[18px]">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl leading-9 font-bold text-gray-900">{t("Create an account")}</h1>
          <p className="text-base leading-6 text-gray-500">
            {t(join ? "Complete your details to join your team." : "Start managing your organization's payroll today.")}
          </p>
        </div>

        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <Field label={t(join ? "Full Name" : "First Name")} labelClass={label} gap="gap-1" error={errors.first}>
            {(id) => <Input id={id} size="lg" autoComplete={join ? "name" : "given-name"} placeholder={t(join ? "e.g. John Doe" : "e.g. John")} value={form.first} onChange={(e) => set("first", e.target.value)} />}
          </Field>
          <Field label={t(join ? "Job Title" : "Last Name")} labelClass={label} gap="gap-1" error={errors.second}>
            {(id) => <Input id={id} size="lg" autoComplete={join ? "organization-title" : "family-name"} placeholder={t(join ? "e.g. Senior HR Manager" : "e.g. Doe")} value={form.second} onChange={(e) => set("second", e.target.value)} />}
          </Field>
          <Field label={t("Work Email")} labelClass={label} gap="gap-1" error={errors.email}>
            {(id) => <Input id={id} size="lg" type="email" autoComplete="email" placeholder={t("e.g. name@company.com")} value={form.email} onChange={(e) => set("email", e.target.value)} />}
          </Field>
          <Field label={t("Password")} labelClass={label} gap="gap-1" hint={t("Must be at least 8 characters.")} error={errors.password}>
            {(id) => <PasswordInput id={id} autoComplete="new-password" value={form.password} onChange={(v) => set("password", v)} />}
          </Field>
          <Field label={t("Confirm Password")} labelClass={label} gap="gap-1" hint={t("Must be at least 8 characters.")} error={errors.confirm}>
            {(id) => <PasswordInput id={id} autoComplete="new-password" value={form.confirm} onChange={(v) => set("confirm", v)} />}
          </Field>
          <div>
            <label className="flex items-start gap-2 text-sm leading-5 font-medium text-gray-700">
              <input type="checkbox" className="mt-0.5 h-4 w-4" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} />
              <span>
                {t("I agree to the")} <Link href="/contact-us" className="text-brand">{t("Terms")}</Link> {t("and")}{" "}
                <Link href="/contact-us" className="text-brand">{t("Privacy Policy")}</Link>
              </span>
            </label>
            {errors.terms && <p role="alert" className="mt-1 text-xs text-red-600">{errors.terms}</p>}
          </div>
          {errors.form && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{errors.form}</p>}
          <button type="submit" disabled={busy} className="h-[46px] rounded-lg bg-brand text-sm font-bold text-white shadow-sm hover:bg-brand-dark disabled:opacity-60">{t("Create Account")}</button>
        </form>

        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-gray-600">
            {t("Already have an account?")}{" "}
            <Link href="/login" className="font-medium text-brand hover:underline">{t("Sign In Now")}</Link>
          </p>
          <LegalLinks className="text-gray-500" />
        </div>
      </div>
    </AuthShell>
  );
}
