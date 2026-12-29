"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { useT } from "../../i18n/useT";
import LanguageSwitcher from "../LanguageSwitcher";
import { authClient, authMessage } from "../../lib/auth-client";
import { useAppData } from "../../context/AppDataContext";
import { FigmaIcon, Icon } from "../ui";

export default function DashboardHeader({
  path, onMenu,
}: {
  path: string;
  onMenu?: () => void;
}) {
  const { language } = useLanguage();
  const t = useT();
  const router = useRouter();
  const { notify } = useAppData();

  const signOut = async () => {
    const { error } = await authClient.signOut();
    if (error) return notify(t(authMessage(error)));
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="no-print flex h-16 lg:h-[91px] w-full items-center gap-2.5 border-b border-ink bg-white px-2 shrink-0">
      {onMenu && (
        <button type="button" onClick={onMenu} aria-label={t("Open menu")} className="lg:hidden p-2 text-ink">
          <Icon name="bars-3" className="w-6 h-6" />
        </button>
      )}
      <Link
        href={language === "ar" ? "/ar" : "/"}
        className="w-[86px] shrink-0 font-logo text-sm font-medium text-brand-dark"
      >
        Payroll SLips
      </Link>
      <p dir="ltr" className="min-w-0 truncate font-logo text-sm sm:text-base font-medium text-ink">{path}</p>
      <div className="flex-1" />
      <LanguageSwitcher />
      <Link href="/contact-us" className="flex items-center gap-2.5 p-2.5 text-base font-medium text-ink hover:text-brand-dark">
        <span className="hidden sm:inline">{t("Help")}</span>
        <FigmaIcon name="help" width={24} height={24} />
      </Link>
      <button type="button" onClick={signOut} aria-label={t("Sign out")} title={t("Sign out")} className="p-2 text-ink hover:text-brand-dark">
        <Icon name="arrow-right-start-on-rectangle" className="flip-rtl w-6 h-6" />
      </button>
    </header>
  );
}
