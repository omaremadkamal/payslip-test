"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { Button, Icon } from "./ui";

export default function Navbar() {
  const { dict, dir, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const home = language === "ar" ? "/ar" : "/";
  const links = [
    { href: home, label: dict.nav.home },
    { href: "/our-users", label: dict.nav.ourUsers },
    { href: "/about", label: dict.nav.about },
    { href: "/contact-us", label: dict.nav.contactUs },
  ];
  const close = () => setOpen(false);

  return (
    <nav dir={dir} className="sticky top-0 z-40 w-full bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1317px] items-center justify-between gap-4 px-4 lg:h-[90px]">
        <Link href={home} className="shrink-0 p-2.5 font-logo text-sm font-medium text-brand-dark">{dict.nav.brand}</Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap px-2.5 text-base leading-10 font-medium text-ink transition-colors hover:text-brand xl:px-[15px]">{l.label}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex xl:gap-6">
          <Button variant="brand" href="/signup" className="h-11 w-[130px] rounded-lg text-base font-medium xl:w-[150px]">{dict.nav.getStarted}</Button>
          <Button variant="brandOutline" href="/login" className="h-11 w-[130px] rounded-lg text-base font-medium xl:w-[150px]">{dict.nav.signIn}</Button>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={dict.nav.toggleMenu} className="p-2 text-ink lg:hidden">
            <Icon name={open ? "x-mark" : "bars-3"} className="w-6 h-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 border-t border-gray-100 bg-white px-6 py-4 shadow-lg lg:hidden">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={close} className="block py-3 text-base font-medium text-ink hover:text-brand">{l.label}</Link>)}
          <div className="mt-3 grid gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2">
            <Button variant="brand" href="/signup" onClick={close} className="h-11 rounded-lg text-base font-medium">{dict.nav.getStarted}</Button>
            <Button variant="brandOutline" href="/login" onClick={close} className="h-11 rounded-lg text-base font-medium">{dict.nav.signIn}</Button>
          </div>
        </div>
      )}
    </nav>
  );
}
