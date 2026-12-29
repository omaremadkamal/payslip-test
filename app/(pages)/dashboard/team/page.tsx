"use client";

import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { BarPage, Button, IconButton, Person, Pill, Table } from "@/app/components/ui";

export default function TeamPage() {
  const t = useT();
  const { members, setMembers, notify } = useAppData();
  return (
    <BarPage title={t("Team & Permissions")}>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg leading-7 font-bold">{t("Team Members")}</h2>
          <p className="text-sm text-gray-500">{t("Manage who has access to this organization.")}</p>
        </div>
        <Button href="/dashboard/team/invite" icon="user-plus" className="h-9 px-4 rounded-lg text-sm font-medium">{t("Invite Member")}</Button>
      </div>
      <Table minWidth="min-w-[960px]" head={["Name", "Job Title", "Permissions", "Status", "Last Active", "Actions"].map((h) => t(h))}>
        {members.map((m, i) => {
          const active = m.status === "Active";
          return (
            <tr key={m.email} className="h-[69px]">
              <td><Person bold name={m.name} detail={m.email} tone={[2, 3, 0][i % 3]} size="w-9 h-9 text-sm" /></td>
              <td className="font-medium">{t(m.jobTitle)}</td>
              <td className="max-w-[260px] text-gray-600">{m.permissions.map((p) => t(p)).join(t(", "))}</td>
              <td><Pill tone={active ? "green" : "yellow"} className="rounded-full px-2 py-0.5 font-medium"><span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-yellow-500"}`} />{t(m.status)}</Pill></td>
              <td className="text-gray-500">{t(m.lastActive)}</td>
              <td className="whitespace-nowrap">
                {m.owner ? <span className="text-xs text-gray-400">{t("Owner")}</span> : (
                  <span className="inline-flex items-center gap-2">
                    {!active && <button type="button" onClick={() => notify(t("Email sending is not connected yet."))} className="text-xs font-medium text-orange-600 hover:underline">{t("Resend")}</button>}
                    <IconButton icon="trash" label={`${t("Remove")}: ${m.name}`} className="text-gray-400 hover:bg-red-50 hover:text-red-600" onClick={() => {
                      if (!window.confirm(t("Remove {name} from the team?", { name: m.name }))) return;
                      setMembers((l) => l.filter((x) => x.email !== m.email));
                      notify(t("Member removed."));
                    }} />
                  </span>
                )}
              </td>
            </tr>
          );
        })}
      </Table>
    </BarPage>
  );
}
