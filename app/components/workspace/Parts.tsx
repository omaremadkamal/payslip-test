"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { useT } from "../../i18n/useT";
import DashboardHeader from "../dashboard/DashboardHeader";
import { Button, Field, Icon, Input, Select } from "../ui";

export function WorkspaceShell({ path, children }: { path: string; children: React.ReactNode }) {
  const { dir } = useLanguage();
  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-gray-50 font-sans text-gray-900">
      <DashboardHeader path={path} />
      <main className="w-full flex-1">{children}</main>
    </div>
  );
}

/** Shared list screen for organizations and branches, including the empty state. */
export function WorkspaceList({
  path, title, subtitle, search, items, addLabel, addHref, noun,
}: {
  path: string; title: string; subtitle?: string; search: string;
  items: { name: string; detail?: string; href: string }[];
  addLabel: string; addHref: string; noun: string;
}) {
  const t = useT();
  const [query, setQuery] = useState("");
  const shown = items.filter((i) => i.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <WorkspaceShell path={path}>
      <div className="mx-auto w-full max-w-[1280px] px-4 py-7 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[26px] sm:text-[29px] leading-9 font-bold">{title}</h1>
            {subtitle && <p className="mt-1 text-[15px] leading-6 text-gray-500">{subtitle}</p>}
          </div>
          <Button href={addHref} className="h-11 px-5 rounded-lg text-[15px] font-medium">
            <Icon name="plus" className="w-5 h-5" />
            {addLabel}
          </Button>
        </div>
        <label className="relative mt-8 block w-full max-w-[384px]">
          <span className="sr-only">{search}</span>
          <Icon name="magnifying-glass" className="absolute start-3.5 top-[13px] w-5 h-5 text-gray-400" />
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={search} className="h-[46px]! ps-10 rounded-lg! shadow-card" />
        </label>
        <ul className="mt-8 flex flex-col gap-2.5">
          {shown.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="flex min-h-[94px] items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-orange-300">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-white"><Icon name="building-office" className="w-6 h-6" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] leading-7 font-bold">{item.name}</span>
                  {item.detail && <span className="mt-1 block text-sm leading-5 text-gray-500">{item.detail}</span>}
                </span>
                <Icon name="chevron-right" className="flip-rtl w-6 h-6 text-gray-400" />
              </Link>
            </li>
          ))}
        </ul>
        {shown.length === 0 && query && <p className="text-sm text-gray-500">{t("Nothing matches your search.")}</p>}
        {items.length === 0 && !query && <p className="text-sm text-gray-500">{noun}</p>}
      </div>
    </WorkspaceShell>
  );
}

export interface CompanyForm { name: string; reg: string; tax: string; currency: string; rate: string; color: string; logo: string }
export const emptyCompany: CompanyForm = { name: "", reg: "", tax: "", currency: "EGP", rate: "1", color: "#F97316", logo: "" };
export type CompanyErrors = Partial<Record<keyof CompanyForm, string>>;

const label = "text-[13px] leading-5 font-medium text-gray-700";

export function validateCompany(form: CompanyForm, t: (s: string) => string): CompanyErrors {
  const errors: CompanyErrors = {};
  if (!form.name.trim()) errors.name = t("This field is required.");
  if (!form.reg.trim()) errors.reg = t("This field is required.");
  if (!form.tax.trim()) errors.tax = t("This field is required.");
  if (!(Number(form.rate) > 0)) errors.rate = t("Enter a rate above zero.");
  return errors;
}

export function CompanyFields({ form, set, errors, rate }: {
  form: CompanyForm; set: (patch: Partial<CompanyForm>) => void; errors: CompanyErrors; rate?: boolean;
}) {
  const t = useT();
  return (
    <>
      <Field label={t("Company Name")} required labelClass={label} gap="gap-1" error={errors.name}>
        {(id) => <Input id={id} size="lg" placeholder={t("e.g. Acme Corp")} value={form.name} onChange={(e) => set({ name: e.target.value })} />}
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={t("Commercial Reg. Number")} required labelClass={label} gap="gap-1" error={errors.reg}>
          {(id) => <Input id={id} size="lg" placeholder={t("e.g. 12345678")} value={form.reg} onChange={(e) => set({ reg: e.target.value })} />}
        </Field>
        <Field label={t("Tax ID Number")} required labelClass={label} gap="gap-1" error={errors.tax}>
          {(id) => <Input id={id} size="lg" placeholder={t("e.g. 987-654-321")} value={form.tax} onChange={(e) => set({ tax: e.target.value })} />}
        </Field>
      </div>
      <div className={rate ? "grid gap-3.5 sm:grid-cols-2" : ""}>
        <Field label={t("Default Currency")} labelClass={label} gap="gap-1">
          {(id) => (
            <Select id={id} size="lg" className="h-[45px]!" value={form.currency} onChange={(e) => set({ currency: e.target.value, rate: e.target.value === "EGP" ? "1" : form.rate })}>
              <option value="EGP">{t("Egyptian Pound (EGP)")}</option>
              <option value="USD">{t("US Dollar (USD)")}</option>
              <option value="EUR">{t("Euro (EUR)")}</option>
            </Select>
          )}
        </Field>
        {rate && (
          <Field label={t("Currency exchange rate (EGP)")} labelClass={label} gap="gap-1" error={errors.rate}>
            {(id) => <Input id={id} size="lg" className="h-[45px]!" type="number" min="0" step="0.01" disabled={form.currency === "EGP"} value={form.rate} onChange={(e) => set({ rate: e.target.value })} />}
          </Field>
        )}
      </div>
    </>
  );
}

export function LogoAndColor({ form, set }: { form: CompanyForm; set: (patch: Partial<CompanyForm>) => void }) {
  const t = useT();
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const pick = (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|svg\+xml)$/.test(file.type) || file.size > 5 * 1024 * 1024) {
      setError(t("Choose a PNG, JPG or SVG up to 5MB."));
      return;
    }
    setError("");
    setPreview(URL.createObjectURL(file));
    set({ logo: file.name });
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field label={t("Organization Logo")} labelClass={label} gap="gap-1" error={error}>
        {(id) => (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
            className="relative flex h-[140px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-center focus-within:border-orange-500"
          >
            <input id={id} type="file" accept=".png,.jpg,.jpeg,.svg" onChange={(e) => pick(e.target.files?.[0])} className="absolute inset-0 cursor-pointer opacity-0" />
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt={t("Logo preview")} className="h-12 max-w-[80%] object-contain" />
            ) : (
              <Icon name="photo" className="w-12 h-12 text-gray-400" strokeWidth={1.2} />
            )}
            <span className="mt-1 max-w-[90%] truncate text-[13px] font-medium text-orange-600">{form.logo || t("Upload a file")}</span>
            <span className="text-xs text-gray-500">{t("PNG, JPG, SVG up to 5MB")}</span>
          </div>
        )}
      </Field>
      <Field label={t("Brand Color")} labelClass={label} gap="gap-1" hint={t("Pick a primary color for your organization's dashboard.")}>
        {(id) => <ColorInput id={id} value={form.color} onChange={(color) => set({ color })} />}
      </Field>
    </div>
  );
}

export function ColorInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const t = useT();
  const valid = /^#[0-9a-f]{6}$/i.test(value);
  return (
    <span className="relative block">
      <input type="color" aria-label={t("Choose a color")} value={valid ? value : "#f97316"} onChange={(e) => onChange(e.target.value.toUpperCase())} className="absolute start-3 top-3 h-[26px] w-[26px] cursor-pointer rounded border border-gray-200 bg-white p-0" />
      <Input id={id} dir="ltr" size="lg" maxLength={7} value={value} onChange={(e) => onChange(e.target.value)} className="ps-12 rtl:text-right" />
    </span>
  );
}

export function FormCard({ title, subtitle, back, children, onSubmit, width = "max-w-[720px]" }: {
  title: string; subtitle: string; back?: { label: string; href: string }; children: React.ReactNode; onSubmit: () => void; width?: string;
}) {
  return (
    <div className={`mx-auto w-full px-4 py-8 lg:py-[53px] sm:px-0 ${width}`}>
      {back && (
        <Link href={back.href} className="mb-4 flex w-fit items-center gap-2 text-[13px] leading-5 text-gray-500 hover:text-gray-900">
          <Icon name="arrow-left" className="flip-rtl w-5 h-5" />
          {back.label}
        </Link>
      )}
      <h1 className="text-[26px] sm:text-[29px] leading-9 font-bold">{title}</h1>
      <p className="mt-2 text-[15px] leading-6 text-gray-500">{subtitle}</p>
      <form
        noValidate
        onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
        className="mt-8 flex flex-col gap-6 rounded-xl border border-gray-200 bg-white p-5 shadow-card sm:p-8"
      >
        {children}
      </form>
    </div>
  );
}

export function FormActions({ secondary, primary }: {
  secondary?: { label: string; href?: string; onClick?: () => void }; primary: string;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-6">
      {secondary && <Button variant="outline" href={secondary.href} onClick={secondary.onClick} className="h-[46px] px-5 rounded-lg text-[15px] font-medium border-gray-300!">{secondary.label}</Button>}
      <Button type="submit" className="h-[46px] px-5 rounded-lg text-[15px] font-bold min-w-[104px]">{primary}</Button>
    </div>
  );
}
