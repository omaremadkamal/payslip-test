"use client";

import { useState } from "react";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import SettingsCard from "@/app/components/settings/SettingsCard";

const groups: [string, [string, string][]][] = [
  ["Payroll Runs", [
    ["Run Finalized", "Receive an email when a payroll run has been successfully processed."],
    ["Approval Required", "Get notified when a run needs your review and approval."],
  ]],
  ["Employees", [
    ["New Employee Joined", "Receive an email when a new employee is added to the system."],
    ["Employee Data Updates", "Get notified when there are changes to employee profiles or salary info."],
  ]],
  ["Security", [["New Device Login", "Receive an alert when your account is accessed from a new device."]]],
];

export default function NotificationsPage() {
  const t = useT();
  const { notify } = useAppData();
  const [off, setOff] = useState(["Employee Data Updates"]);
  return (
    <SettingsCard title={t("Email Notifications")} subtitle={t("Choose what you want to be notified about.")} action={t("Save Preferences")} onSubmit={() => notify(t("Changes kept for this visit. Saving needs a backend."))}>
      <div className="flex flex-col gap-8">
        {groups.map(([title, items], i) => (
          <fieldset key={title} className={i ? "border-t border-gray-100 pt-8" : ""}>
            <legend className="float-start mb-4 w-full text-sm leading-5 font-bold">{t(title)}</legend>
            <div className="clear-both flex flex-col gap-3">
              {items.map(([name, text]) => (
                <label key={name} className="flex items-start gap-3">
                  <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0" checked={!off.includes(name)} onChange={() => setOff((l) => (l.includes(name) ? l.filter((x) => x !== name) : [...l, name]))} />
                  <span><span className="block text-base leading-6 font-medium">{t(name)}</span><span className="block text-sm leading-5 text-gray-500">{t(text)}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </SettingsCard>
  );
}
