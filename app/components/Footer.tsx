"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { Button, FigmaIcon, isEmail } from "./ui";

const companyLinks = ["/about", "/contact-us", "/contact-us", "/contact-us"];
const productLinks = ["/dashboard/payroll-runs", "/dashboard/calculator", "/dashboard/payslips", "/dashboard/calculator"];
const social = [
  ["social-mail", 16, 16], ["social-tiktok", 20, 20], ["social-youtube", 20, 15],
  ["social-linkedin", 18, 18], ["social-instagram", 18, 19], ["social-facebook", 10, 19],
] as const;

function LinkList({ title, items, hrefs }: { title: string; items: string[]; hrefs: string[] }) {
  return (
    <div>
      <h2 className="text-[17px] leading-[22px] font-medium text-[#212529]">{title}</h2>
      <ul className="mt-3.5 flex flex-col gap-3.5">
        {items.map((label, i) => <li key={label}><Link href={hrefs[i]} className="text-base leading-[26px] text-[#737373] capitalize hover:text-brand">{label}</Link></li>)}
      </ul>
    </div>
  );
}

/** `cta` shows the "Ready to…" block and orange line used on the home and users pages. */
export default function Footer({ cta = true }: { cta?: boolean }) {
  const { dict, dir } = useLanguage();
  const f = dict.footer;
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  return (
    <footer dir={dir} className="w-full bg-white">
      {cta && (
        <>
          <section className="flex flex-col items-center gap-6 px-4 py-16 text-center text-ink xl:gap-[37px] xl:py-[88px]">
            <h2 className="text-[30px] leading-tight font-bold sm:text-4xl xl:text-5xl xl:leading-[57.6px]">{f.ctaTitle}</h2>
            <p className="max-w-[760px] text-lg leading-7 xl:text-2xl xl:leading-[28.8px]">{f.ctaDesc}</p>
            <div className="flex w-full flex-col justify-center gap-2.5 sm:flex-row">
              <Button variant="brand" href="/signup" className="h-11 min-w-[171px] rounded-lg px-1.5 text-base font-medium">{f.createAccount}</Button>
              <Button variant="brandOutline" href="/contact-us" className="h-11 min-w-[171px] rounded-lg px-3 text-base font-medium">{f.contactSupport}</Button>
            </div>
          </section>
          <hr className="mx-auto w-[calc(100%-2rem)] max-w-[1248px] border-t-2 border-brand" />
        </>
      )}
      <div className={`mx-auto grid max-w-[1213px] gap-10 px-6 pb-8 sm:grid-cols-2 lg:grid-cols-[376fr_176fr_176fr_376fr] lg:gap-5 ${cta ? "pt-12 xl:pt-24" : "pt-10"}`}>
        <div>
          <p className="font-logo text-sm leading-[17px] font-medium text-brand">{dict.nav.brand}</p>
          <p className="mt-[33px] max-w-[295px] text-base leading-5 text-[#737373]">{f.brandDesc}</p>
          <div className="mt-[33px] flex items-end gap-6" aria-hidden="true">
            {social.map(([name, w, h]) => <FigmaIcon key={name} name={name} width={w} height={h} />)}
          </div>
          <p className="mt-10 text-sm leading-[21px] font-medium text-[#737373] lg:mt-[70px]">{f.hotline}</p>
          <a href="tel:12345" className="text-[32px] leading-10 font-bold text-brand">12345</a>
        </div>
        <LinkList title={f.companyTitle} items={f.companies} hrefs={companyLinks} />
        <LinkList title={f.productTitle} items={f.products} hrefs={productLinks} />
        <div>
          <h2 className="text-[17px] leading-[22px] font-medium text-[#212529]">{f.newsletterTitle}</h2>
          <p className="mt-3.5 text-base leading-[26px] text-[#737373]">{f.newsletterDesc}</p>
          <form
            noValidate
            onSubmit={(e) => { e.preventDefault(); setNote(isEmail(email) ? f.subscribePending : f.subscribeInvalid); }}
            className="mt-3.5 flex items-center gap-2 rounded-[5px] border border-[#dee2e6] px-[13px] py-3 focus-within:border-brand"
          >
            <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setNote(""); }} placeholder={f.emailPlaceholder} aria-label={f.emailPlaceholder} className="min-w-0 flex-1 bg-transparent text-base text-[#212529] placeholder:text-[#212529]/75 focus:outline-none" />
            <button type="submit" className="h-[42px] shrink-0 rounded-lg bg-brand px-2 text-base text-white hover:bg-brand-dark">{f.subscribe}</button>
          </form>
          <p aria-live="polite" className="mt-2 text-sm text-[#737373]">{note}</p>
        </div>
      </div>
    </footer>
  );
}
