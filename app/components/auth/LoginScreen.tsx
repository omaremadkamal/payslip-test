"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useT } from "../../i18n/useT";
import { useAppData } from "../../context/AppDataContext";
import { Field, FigmaIcon, Input, isEmail } from "../ui";
import { AuthShell, LegalLinks, PasswordInput } from "./AuthParts";

/** No backend yet: a valid-looking form simply opens the organizations page. */
export default function LoginScreen({ google = false }: { google?: boolean }) {
  const t = useT();
  const router = useRouter();
  const { notify } = useAppData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const label = "text-sm leading-[21px] font-medium text-ink";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      email: isEmail(email) ? undefined : t("Enter a valid email address."),
      password: password ? undefined : t("Enter your password."),
    };
    setErrors(next);
    if (!next.email && !next.password) router.push("/organizations");
  };

  return (
    <AuthShell
      variant="login"
      title={t("Simplify your\nworkforce management.")}
      description={t("The all-in-one platform for payroll, benefits, and HR compliance built for modern teams.")}
    >
      <div className="flex w-full max-w-[440px] flex-col gap-6">
        <div>
          <h1 className="text-[28px] sm:text-[32px] leading-10 font-bold text-ink">{t("Sign in to your account")}</h1>
          <p className="mt-6 text-base leading-6 text-[#617589]">{t("Welcome back! Please enter your details.")}</p>
        </div>

        {google ? (
          <button
            type="button"
            onClick={() => notify(t("Google sign-in is not connected yet."))}
            className="flex h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-orange-600 bg-white text-sm font-medium text-[#1f1f1f] hover:bg-gray-50"
          >
            <FigmaIcon name="google" width={18} height={18} />
            {t("Sign in with Google")}
          </button>
        ) : (
          <form noValidate onSubmit={submit} className="flex flex-col gap-5">
            <Field label={t("Email Address")} labelClass={label} gap="gap-2.5" error={errors.email}>
              {(id) => <Input id={id} type="email" autoComplete="email" size="lg" className="h-12! border-[#dbe0e6]" placeholder={t("e.g. name@company.com")} value={email} onChange={(e) => setEmail(e.target.value)} />}
            </Field>
            <Field
              label={t("Password")} labelClass={label} gap="gap-2" error={errors.password}
              aside={<Link href="/forgot-password" className="text-sm font-medium text-brand hover:underline">{t("Forgot Password?")}</Link>}
            >
              {(id) => <PasswordInput id={id} autoComplete="current-password" value={password} onChange={setPassword} />}
            </Field>
            <label className="flex w-fit items-center gap-2 text-sm font-medium text-[#617589]">
              <input type="checkbox" className="h-4 w-4" />
              {t("Remember me for 30 days")}
            </label>
            <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand text-base font-bold text-white hover:bg-brand-dark">
              {t("Sign In")}
              <FigmaIcon name="arrow-right-white" width={20} height={24} className="flip-rtl" />
            </button>
          </form>
        )}

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-[#617589]">
            {t("Don't have an account?")}{" "}
            <Link href="/signup" className="font-bold text-brand hover:underline">{t("Sign Up Now")}</Link>
          </p>
          <LegalLinks />
        </div>
      </div>
    </AuthShell>
  );
}
