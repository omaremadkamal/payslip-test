"use client";

import ResetOnLeave from "@/app/components/ResetOnLeave";
import { useState } from "react";
import {
  CompanyErrors, CompanyFields, emptyCompany, FormActions, FormCard, LogoAndColor, validateCompany,
} from "@/app/components/workspace/Parts";
import { Button, Field, Icon, Input, isEmail, Select } from "@/app/components/ui";
import { PasswordInput } from "@/app/components/auth/AuthParts";
import { useAppData } from "@/app/context/AppDataContext";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/app/i18n/useT";

const label = "text-[13px] leading-5 font-medium text-gray-700";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="border-b border-gray-100 pb-2 text-[17px] leading-7 font-bold">{children}</h2>;
}

/** Steps a new organization admin sees right after signing up. */
function OnboardingPageContent() {
  const t = useT();
  const { dir } = useLanguage();
  const { setOrganizations } = useAppData();
  const [step, setStep] = useState(0);
  const [company, setCompany] = useState(emptyCompany);
  const [errors, setErrors] = useState<CompanyErrors>({});
  const [mail, setMail] = useState({ name: "", title: "", dept: "", host: "", port: "", security: "TLS", email: "", password: "" });
  const [mailError, setMailError] = useState("");
  const setC = (p: Partial<typeof company>) => setCompany((c) => ({ ...c, ...p }));
  const setM = (p: Partial<typeof mail>) => setMail((m) => ({ ...m, ...p }));
  const go = (n: number) => { setStep(n); window.scrollTo(0, 0); };

  const companyStep = () => {
    const next = validateCompany(company, t);
    setErrors(next);
    if (!Object.keys(next).length) go(1);
  };

  const mailStep = () => {
    if (mail.email && !isEmail(mail.email)) return setMailError(t("Enter a valid email address."));
    setMailError("");
    setOrganizations((list) => [...new Set([...list, company.name.trim()])]);
    go(3);
  };

  const text = (key: keyof typeof mail, title: string, placeholder: string, extra = {}) => (
    <Field label={t(title)} labelClass={label} gap="gap-1">
      {(id) => <Input id={id} size="lg" placeholder={t(placeholder)} value={mail[key]} onChange={(e) => setM({ [key]: e.target.value })} {...extra} />}
    </Field>
  );

  return (
    <main dir={dir} className="flex min-h-screen flex-col justify-center bg-gray-50 font-sans text-gray-900">
      {step === 0 && (
        <FormCard title={t("Create New Organization")} subtitle={t("Enter your company details to set up a new payroll workspace.")} onSubmit={companyStep}>
          <CompanyFields form={company} set={setC} errors={errors} rate />
          <FormActions primary={t("Next")} />
        </FormCard>
      )}

      {step === 1 && (
        <FormCard title={t("Create New Organization")} subtitle={t("Enter your company details to set up a new payroll workspace.")} onSubmit={() => go(2)}>
          <LogoAndColor form={company} set={setC} />
          <FormActions secondary={{ label: t("Back"), onClick: () => go(0) }} primary={t("Create Organization")} />
        </FormCard>
      )}

      {step === 2 && (
        <FormCard width="max-w-[768px]" title={t("Communication Settings")} subtitle={t("Configure email settings for system notifications and communications.")} onSubmit={mailStep}>
          <SectionTitle>{t("Sender Information")}</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2">
            {text("name", "Sender Name", "e.g. HR Team")}
            {text("title", "Sender Title", "e.g. HR Manager")}
          </div>
          {text("dept", "Sender Department", "e.g. Human Resources")}
          <SectionTitle>{t("SMTP Configuration")}</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2">
            {text("host", "Host", "e.g. smtp.office365.com")}
            {text("port", "Port Number", "e.g. 587", { type: "number", min: 1, max: 65535 })}
          </div>
          <Field label={t("Security")} labelClass={label} gap="gap-1">
            {(id) => (
              <Select id={id} size="lg" className="h-[45px]!" value={mail.security} onChange={(e) => setM({ security: e.target.value })}>
                <option>TLS</option>
                <option>SSL</option>
                <option value="None">{t("None")}</option>
              </Select>
            )}
          </Field>
          <SectionTitle>{t("Email Authentication")}</SectionTitle>
          <Field label={t("Sender Email")} labelClass={label} gap="gap-1" error={mailError}>
            {(id) => <Input id={id} size="lg" type="email" placeholder={t("e.g. hr@cairotech.com")} value={mail.email} onChange={(e) => setM({ email: e.target.value })} />}
          </Field>
          <Field label={t("Sender's Email Password")} labelClass={label} gap="gap-1">
            {(id) => <PasswordInput id={id} autoComplete="off" value={mail.password} onChange={(password) => setM({ password })} />}
          </Field>
          <FormActions secondary={{ label: t("Back"), onClick: () => go(1) }} primary={t("Next")} />
        </FormCard>
      )}

      {step === 3 && (
        <div className="mx-auto w-full max-w-[544px] p-4">
          <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-10 text-center shadow-[0_10px_30px_rgb(0_0_0/0.06)] sm:px-10">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="check" className="w-10 h-10" strokeWidth={2.5} /></span>
            <h1 className="mt-6 text-[26px] sm:text-3xl leading-9 font-bold">{t("Profile Completed!")}</h1>
            <p className="mt-4 text-lg leading-7 text-gray-600">{t("Welcome aboard. Your account has been successfully created. You can now access your dashboard.")}</p>
            <Button href="/dashboard" className="mt-8 h-[62px] w-full rounded-xl text-lg font-bold">
              {t("Go to Dashboard")}
              <Icon name="arrow-right" className="flip-rtl w-5 h-5" strokeWidth={2} />
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function OnboardingPage() {
  return <ResetOnLeave><OnboardingPageContent /></ResetOnLeave>;
}
