"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Button, Field, Icon, IconName, Input, isEmail, Select } from "./ui";

const empty = { firstName: "", lastName: "", email: "", subject: "0", message: "" };

function InfoRow({ icon, tone, title, text, children }: { icon: IconName; tone: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon name={icon} className="w-6 h-6" /></span>
      <div>
        <h3 className="text-base leading-6 font-bold text-gray-900">{title}</h3>
        <p className="mt-1 text-sm leading-5 text-gray-500">{text}</p>
        <div className="mt-2 text-base leading-6 font-medium text-orange-600">{children}</div>
      </div>
    </div>
  );
}

export default function ContactForm() {
  const { dict } = useLanguage();
  const c = dict.contact;
  const [form, setForm] = useState(empty);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (patch: Partial<typeof empty>) => setForm((f) => ({ ...f, ...patch }));
  const label = "text-sm leading-5 font-bold text-gray-900";

  // Connect this to an API route or mail service to actually deliver messages.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (![form.firstName, form.lastName, form.email, form.message].every((v) => v.trim()))
      return setNotice({ ok: false, text: c.toastIncomplete });
    if (!isEmail(form.email)) return setNotice({ ok: false, text: c.toastInvalidEmail });
    setNotice({ ok: true, text: c.toastPending });
  };

  return (
    <section className="bg-orange-50/50 px-4 py-16 sm:px-8 lg:py-20">
      {notice && (
        <div role="alert" className={`fixed inset-x-4 top-24 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border bg-white p-4 shadow-xl ${notice.ok ? "border-blue-500" : "border-red-500"}`}>
          <Icon name={notice.ok ? "information-circle" : "x-circle"} className={`w-6 h-6 ${notice.ok ? "text-blue-600" : "text-red-600"}`} />
          <div className="flex-1 text-sm"><p className="font-bold">{notice.ok ? c.infoToastTitle : c.errorTitle}</p><p className="text-gray-600">{notice.text}</p></div>
          <button type="button" onClick={() => setNotice(null)} aria-label={c.close} className="text-gray-400 hover:text-gray-700"><Icon name="x-mark" /></button>
        </div>
      )}
      <div className="mx-auto grid max-w-[1232px] gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="text-xl leading-7 font-bold text-gray-900">{c.infoTitle}</h2>
          <p className="mt-6 text-base leading-[26px] text-gray-500">{c.infoDesc}</p>
          <div className="mt-8 flex flex-col gap-8">
            <InfoRow icon="chat-bubble-left-right" tone="bg-blue-100 text-blue-600" title={c.salesTitle} text={c.salesDesc}><a href="mailto:sales@payrollslips.com" className="hover:underline">sales@payrollslips.com</a></InfoRow>
            <InfoRow icon="map-pin" tone="bg-orange-100 text-orange-600" title={c.visitTitle} text={c.visitDesc}>{c.address1}<br />{c.address2}</InfoRow>
            <InfoRow icon="phone" tone="bg-green-100 text-green-700" title={c.callTitle} text={c.callDesc}><a href="tel:12345" className="hover:underline">12345</a></InfoRow>
          </div>
        </div>
        <form noValidate onSubmit={submit} className="flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label={c.firstName} labelClass={label} gap="gap-2">{(id) => <Input id={id} size="lg" autoComplete="given-name" placeholder={c.firstNamePlaceholder} value={form.firstName} onChange={(e) => set({ firstName: e.target.value })} />}</Field>
            <Field label={c.lastName} labelClass={label} gap="gap-2">{(id) => <Input id={id} size="lg" autoComplete="family-name" placeholder={c.lastNamePlaceholder} value={form.lastName} onChange={(e) => set({ lastName: e.target.value })} />}</Field>
          </div>
          <Field label={c.email} labelClass={label} gap="gap-2">{(id) => <Input id={id} size="lg" type="email" autoComplete="email" placeholder={c.emailPlaceholder} value={form.email} onChange={(e) => set({ email: e.target.value })} />}</Field>
          <Field label={c.subject} labelClass={label} gap="gap-2">
            {(id) => <Select id={id} size="lg" className="h-12! text-gray-600!" value={form.subject} onChange={(e) => set({ subject: e.target.value })}>{c.subjects.map((s, i) => <option key={s} value={i}>{s}</option>)}</Select>}
          </Field>
          <Field label={c.message} labelClass={label} gap="gap-2">
            {(id) => <textarea id={id} rows={4} placeholder={c.messagePlaceholder} value={form.message} onChange={(e) => set({ message: e.target.value })} className="h-[122px] w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-base leading-6 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500" />}
          </Field>
          <Button type="submit" className="h-14 rounded-xl text-base font-bold shadow-lg! shadow-orange-500/20">{c.sendMessage}</Button>
        </form>
      </div>
    </section>
  );
}
