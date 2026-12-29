"use client";

import React, { useEffect, useState } from "react";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { Button, Card, Field, Icon, Input, PageTitle } from "@/app/components/ui";

const label = "text-sm leading-5 text-gray-700";

export default function CompanyProfilePage() {
  const t = useT();
  const { notify } = useAppData();
  const [form, setForm] = useState({
    name: "dliver.io", legal: "Dliver Logistics Solutions S.A.E", reg: "98234-CR", tax: "382-910-472",
    address: "12-B Industrial Zone, Fifth Settlement, New Cairo, Egypt.",
  });
  const [color, setColor] = useState("#F97316");
  const [logo, setLogo] = useState("");
  const [logoError, setLogoError] = useState("");
  const [error, setError] = useState("");
  useEffect(() => () => { if (logo) URL.revokeObjectURL(logo); }, [logo]);

  const field = (key: keyof typeof form, title: string, err?: string) => (
    <Field label={t(title)} labelClass={label} error={err}>
      {(id) => <Input id={id} size="md" className="text-sm!" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />}
    </Field>
  );
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = !form.name.trim();
    setError(missing ? t("This field is required.") : "");
    if (!missing) notify(t("Changes kept for this visit. Saving needs a backend."));
  };
  const pick = (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpeg)$/.test(file.type) || file.size > 2 * 1024 * 1024) return setLogoError(t("Choose a PNG or JPG up to 2MB."));
    setLogoError("");
    setLogo(URL.createObjectURL(file));
  };

  return (
    <div className="mx-auto w-full max-w-[1282px] px-4 py-6 sm:px-8 lg:pt-[38px]">
      <PageTitle title={t("Company Profile")} subtitle={t("Manage your organization's legal information and branding.")} />
      <Card className="mt-8 border-gray-200!">
        <form noValidate onSubmit={submit}>
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
            <div><h2 className="text-lg leading-7 font-bold">{t("Organization Details")}</h2><p className="text-sm text-gray-500">{t("Essential legal and identification data.")}</p></div>
            <Button type="submit" className="h-9 px-4 rounded-lg text-sm font-bold">{t("Save Changes")}</Button>
          </div>
          <div className="grid gap-6 border-t border-gray-100 p-5 sm:grid-cols-2 sm:p-6">
            {field("name", "Company Name", error)}
            {field("legal", "Legal Entity Name")}
            {field("reg", "Commercial Registration No.")}
            {field("tax", "Tax Identification Number (TIN)")}
            <Field label={t("Registered Address")} labelClass={label} className="sm:col-span-2">
              {(id) => <textarea id={id} rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full resize-y rounded-lg border border-gray-200 px-4 py-2 text-sm leading-6 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500" />}
            </Field>
          </div>
        </form>
      </Card>
      <Card className="mt-8 border-gray-200!">
        <div className="p-5 sm:p-6"><h2 className="text-lg leading-7 font-bold">{t("Branding")}</h2><p className="text-sm text-gray-500">{t("Customize how your company appears.")}</p></div>
        <div className="grid gap-8 border-t border-gray-100 p-5 sm:grid-cols-2 sm:gap-6 sm:p-6">
          <div>
            <p className={label}>{t("Company Logo")}</p>
            <div className="mt-3.5 flex items-center gap-4">
              <label className="relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 hover:border-orange-400 focus-within:border-orange-500">
                <input type="file" accept="image/png,image/jpeg" aria-label={t("Upload a square logo")} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {logo ? <img src={logo} alt={t("Logo preview")} className="h-full w-full object-cover" /> : <Icon name="cloud-arrow-up" className="w-6 h-6" />}
              </label>
              <div className="text-xs leading-4">
                <p className="font-medium text-gray-700">{t("Upload a square logo")}</p>
                <p className="text-gray-500">{t("PNG, JPG up to 2MB")}</p>
                <button type="button" onClick={() => setLogo("")} disabled={!logo} className="mt-2 font-bold text-orange-600 disabled:opacity-40">{t("Remove")}</button>
                {logoError && <p role="alert" className="mt-1 text-red-600">{logoError}</p>}
              </div>
            </div>
          </div>
          <Field label={t("Brand Color")} labelClass={label} gap="gap-[31px]">
            {(id) => (
              <span dir="ltr" className="flex items-center gap-3 rtl:justify-end">
                <input type="color" aria-label={t("Choose a color")} value={/^#[0-9a-f]{6}$/i.test(color) ? color : "#f97316"} onChange={(e) => setColor(e.target.value.toUpperCase())} className="h-10 w-10 shrink-0 cursor-pointer rounded-lg border border-black/10 p-0" />
                <Input id={id} size="md" maxLength={7} className="h-[38px]! max-w-[234px] text-sm!" value={color} onChange={(e) => setColor(e.target.value)} />
              </span>
            )}
          </Field>
        </div>
      </Card>
    </div>
  );
}
