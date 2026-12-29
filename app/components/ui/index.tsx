"use client";

import React, { useId } from "react";
import Link from "next/link";
import Icon, { IconName } from "./Icon";
import { useT } from "../../i18n/useT";
import { initials } from "../../lib/data";

export { Icon };
export type { IconName };

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------- Buttons ---------- */

const variants = {
  primary: "bg-orange-500 text-white shadow-card hover:bg-orange-600",
  strong: "bg-orange-600 text-white shadow-card hover:bg-orange-700",
  brand: "bg-brand text-white hover:bg-brand-dark",
  dark: "bg-gray-900 text-white hover:bg-gray-800",
  outline: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50",
  brandOutline: "border border-brand text-brand hover:bg-orange-50",
};

interface ButtonProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  icon?: IconName;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
}

export function Button({
  children, variant = "primary", icon, href, onClick, type = "button",
  className = "h-10 px-4 rounded-xl text-sm font-medium", disabled,
}: ButtonProps) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    className,
  );
  const content = (
    <>
      {icon && <Icon name={icon} className="w-4 h-4" strokeWidth={2} />}
      {children}
    </>
  );
  if (href)
    return <Link href={href} onClick={onClick} className={classes}>{content}</Link>;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

/* ---------- Form controls ---------- */

export function Field({
  label, required, hint, error, className, labelClass = "text-sm leading-5 font-medium text-gray-700", gap = "gap-1.5", aside, children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  labelClass?: string;
  gap?: string;
  aside?: React.ReactNode;
  children: (id: string) => React.ReactNode;
}) {
  const id = useId();
  return (
    <div className={cx("flex flex-col min-w-0", gap, className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className={labelClass}>
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
        {aside}
      </div>
      {children(id)}
      {error ? (
        <p role="alert" className="text-xs leading-4 text-red-600">{error}</p>
      ) : (
        hint && <p className="text-xs leading-4 text-gray-500">{hint}</p>
      )}
    </div>
  );
}

export const inputBase =
  "w-full min-w-0 border bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const sizes = {
  sm: "h-[42px] px-4 rounded-xl text-sm border-gray-200",
  md: "h-[42px] px-4 rounded-lg text-base border-gray-200",
  lg: "h-[50px] px-4 rounded-lg text-base border-gray-300",
};

export function Input({
  size = "sm", className, ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & { size?: keyof typeof sizes }) {
  return <input {...props} className={cx(inputBase, sizes[size], className)} />;
}

export function Select({
  size = "sm", className, children, ...props
}: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> & { size?: keyof typeof sizes }) {
  return (
    <span className="relative block min-w-0">
      <select {...props} className={cx(inputBase, sizes[size], "appearance-none pe-9", className)}>
        {children}
      </select>
      <Icon name="chevron-down" className="pointer-events-none absolute end-3 top-1/2 w-4 h-4 -translate-y-1/2 text-gray-500" />
    </span>
  );
}

export function SearchInput({
  value, onChange, placeholder, className,
}: { value: string; onChange: (v: string) => void; placeholder: string; className?: string }) {
  return (
    <span className={cx("relative block", className)}>
      <Icon name="magnifying-glass" className="pointer-events-none absolute start-3 top-1/2 w-5 h-5 -translate-y-1/2 text-gray-400" />
      <Input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="ps-10" />
    </span>
  );
}

export function Segmented<T extends string>({
  value, onChange, options, label, className = "h-[42px]", active = "text-orange-600",
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
  className?: string;
  active?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cx("flex rounded-xl border border-gray-200 bg-gray-50 p-1", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={cx(
            "flex-1 rounded-lg px-3 text-sm font-medium transition-colors",
            o.value === value ? cx("bg-white shadow-sm", active) : "text-gray-500 hover:text-gray-700",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Layout ---------- */

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("rounded-2xl border border-gray-100 bg-white shadow-card", className)}>
      {children}
    </div>
  );
}

/** Page body aligned to the 1152px column used by the Figma app screens. */
export function PageBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1152px] px-4 py-6 sm:px-8 lg:pb-8 lg:pt-24", className)}>
      {children}
    </div>
  );
}

/** Page with the 64px title bar used by reports, team and calculator screens. */
export function BarPage({
  title, badge, actions, children, className,
}: { title: string; badge?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1152px] lg:pt-16", className)}>
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-xl leading-7 font-bold text-gray-900">{title}</h1>
          {badge}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-3 sm:gap-4">{actions}</div>}
      </div>
      <div className="px-4 py-6 sm:p-8">{children}</div>
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl leading-8 font-bold text-gray-900">{title}</h1>
      {subtitle && <div className="text-base leading-6 text-gray-500">{subtitle}</div>}
    </div>
  );
}

/* ---------- Tables ---------- */

export function Table({
  head, children, minWidth = "min-w-[860px]", footer, headClass = "h-12",
}: {
  head: (string | React.ReactNode)[];
  children: React.ReactNode;
  minWidth?: string;
  footer?: React.ReactNode;
  headClass?: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto" tabIndex={0} role="region">
        <table className={cx("w-full border-collapse text-start text-sm", minWidth)}>
          <thead className="border-b border-gray-100 bg-gray-50">
            <tr className={headClass}>
              {head.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={cx(
                    "px-3 text-xs leading-4 font-bold text-gray-500 first:ps-6 last:pe-6",
                    i === head.length - 1 && i > 0 ? "text-end" : "text-start",
                  )}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&>tr]:border-t [&>tr]:border-gray-50 [&>tr:first-child]:border-t-0 [&_td]:px-3 [&_td:first-child]:ps-6 [&_td:last-child]:pe-6 [&_td:last-child]:text-end">
            {children}
          </tbody>
        </table>
      </div>
      {footer}
    </Card>
  );
}

export function Pager({
  page, pageSize, total, noun, onPage,
}: { page: number; pageSize: number; total: number; noun: string; onPage: (p: number) => void }) {
  const t = useT();
  const from = total ? (page - 1) * pageSize + 1 : 0;
  const to = Math.min(page * pageSize, total);
  const btn =
    "h-[34px] rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed";
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
      <p className="text-sm text-gray-500">
        {t("Showing {from}-{to} of {total}", { from, to, total })} {noun}
      </p>
      <div className="flex gap-2">
        <button type="button" className={btn} disabled={page <= 1} onClick={() => onPage(page - 1)}>{t("Previous")}</button>
        <button type="button" className={btn} disabled={to >= total} onClick={() => onPage(page + 1)}>{t("Next")}</button>
      </div>
    </div>
  );
}

/* ---------- Small pieces ---------- */

const tones = [
  "bg-gray-100 text-gray-600",
  "bg-indigo-50 text-indigo-600",
  "bg-orange-100 text-orange-600",
  "bg-blue-100 text-blue-600",
  "bg-amber-50 text-amber-600",
  "bg-emerald-50 text-emerald-700",
];

export function Avatar({
  name, tone = 0, size = "w-10 h-10 text-sm",
}: { name: string; tone?: number; size?: string }) {
  return (
    <span aria-hidden="true" className={cx("inline-flex shrink-0 items-center justify-center rounded-full font-bold", tones[tone % tones.length], size)}>
      {initials(name)}
    </span>
  );
}

export function Person({
  name, detail, tone, size, bold,
}: { name: string; detail: string; tone?: number; size?: string; bold?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name={name} tone={tone} size={size} />
      <div className="min-w-0">
        <p className={cx("text-sm leading-5 text-gray-900", bold ? "font-bold" : "font-medium")}>{name}</p>
        <p className="text-xs leading-4 text-gray-500">{detail}</p>
      </div>
    </div>
  );
}

const pills = {
  green: "bg-emerald-50 text-emerald-700",
  orange: "bg-orange-50 text-orange-700",
  red: "bg-red-50 text-red-700",
  gray: "bg-gray-100 text-gray-600",
  yellow: "bg-yellow-50 text-yellow-700",
  mint: "bg-emerald-100 text-emerald-700",
};

export function Pill({
  tone, icon, children, className = "rounded-full px-2.5 py-1 font-bold",
}: { tone: keyof typeof pills; icon?: IconName; children: React.ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 whitespace-nowrap text-xs leading-4", pills[tone], className)}>
      {icon && <Icon name={icon} className="w-3 h-3" strokeWidth={2.5} />}
      {children}
    </span>
  );
}

export const statusTone = { Active: "green", Resigned: "orange", Terminated: "red" } as const;

export function IconButton({
  icon, label, onClick, href, className = "text-gray-400 hover:text-gray-700 hover:bg-gray-100",
}: { icon: IconName; label: string; onClick?: () => void; href?: string; className?: string }) {
  const classes = cx("inline-flex w-9 h-9 items-center justify-center rounded-lg transition-colors", className);
  if (href)
    return <Link href={href} aria-label={label} title={label} className={classes}><Icon name={icon} /></Link>;
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={classes}>
      <Icon name={icon} />
    </button>
  );
}

/** An icon exported from the Figma file. */
export function FigmaIcon({ name, width, height, className }: { name: string; width: number; height: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/icons/${name}.svg`} alt="" width={width} height={height} className={cx("shrink-0", className)} />;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="px-6 py-10 text-center text-sm text-gray-500">{children}</p>;
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
