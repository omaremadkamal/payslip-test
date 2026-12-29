"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { useT } from "../../i18n/useT";
import { FigmaIcon, Icon, Input } from "../ui";

/** Orange brand panel on the left, form on the right. The panel is hidden on small screens. */
export function AuthShell({
  title, description, variant, children,
}: {
  title: string;
  description: string;
  variant: "login" | "signup";
  children: React.ReactNode;
}) {
  const { dir } = useLanguage();
  const t = useT();
  const login = variant === "login";
  const dots = login
    ? ["bg-white/20 border-white", "bg-white/40 border-white -ms-2", "bg-white/60 border-white -ms-2"]
    : ["bg-orange-200 border-orange-500", "bg-orange-300 border-orange-500 -ms-3", "bg-orange-100 border-orange-500 -ms-3"];

  return (
    <div dir={dir} className={`flex min-h-screen font-sans ${login ? "bg-white" : "bg-gray-50"}`}>
      <aside className="relative hidden w-1/2 overflow-hidden bg-brand text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        {login ? (
          <div aria-hidden="true" className="absolute -start-[72px] top-[390px] h-[600px] w-[600px] rounded-full bg-white/10 blur-[64px]" />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 opacity-10">
            <div className="absolute -start-24 -top-24 h-96 w-96 rounded-full bg-white blur-[64px]" />
            <div className="absolute bottom-1/4 end-0 h-64 w-64 rounded-full bg-orange-300 blur-[40px]" />
            <div className="absolute -bottom-0 start-1/3 h-80 w-80 rounded-full bg-white blur-[64px]" />
          </div>
        )}
        <Link href="/" className={`relative w-fit font-bold ${login ? "text-xl leading-7" : "text-2xl leading-8"}`}>Payroll Slips</Link>
        <div className={`relative flex flex-col ${login ? "gap-7" : "gap-[57px]"}`}>
          <p className="max-w-[600px] whitespace-pre-line ltr:tracking-[-0.02em] text-4xl font-bold xl:text-5xl xl:leading-[60px]">{title}</p>
          <p className="max-w-[583px] text-lg leading-7 text-orange-50">{description}</p>
        </div>
        <div className="relative flex items-center gap-4">
          <span className="flex" aria-hidden="true">
            {dots.map((d) => <span key={d} className={`${login ? "h-8 w-8" : "h-10 w-10"} rounded-full border-2 ${d}`} />)}
          </span>
          <span className="text-sm font-medium">{t("Trusted by 5,000+ growing businesses.")}</span>
        </div>
      </aside>
      <main className="flex w-full flex-col items-center justify-center px-6 py-10 lg:w-1/2">
        <Link href="/" className="mb-10 w-full max-w-[448px] text-xl font-bold text-brand lg:hidden">Payroll Slips</Link>
        {children}
      </main>
    </div>
  );
}

export function PasswordInput({ id, value, onChange, size = "lg", autoComplete }: {
  id: string; value: string; onChange: (v: string) => void; size?: "sm" | "md" | "lg"; autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  const t = useT();
  return (
    <span className="relative block">
      <Input id={id} size={size} type={show ? "text" : "password"} autoComplete={autoComplete} placeholder="••••••••" value={value} onChange={(e) => onChange(e.target.value)} className="pe-12" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show} aria-label={t(show ? "Hide password" : "Show password")} className="absolute inset-y-0 end-0 flex w-11 items-center justify-center text-gray-400 hover:text-gray-600">
        {show ? <Icon name="eye" /> : <FigmaIcon name="eye-off" width={20} height={24} />}
      </button>
    </span>
  );
}

export function LegalLinks({ className = "text-[#617589]" }: { className?: string }) {
  const t = useT();
  return (
    <div className={`flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs leading-4 ${className}`}>
      <Link href="/contact-us">{t("Privacy Policy")}</Link>
      <Link href="/contact-us">{t("Terms of Service")}</Link>
      <Link href="/contact-us">{t("Help Center")}</Link>
    </div>
  );
}
