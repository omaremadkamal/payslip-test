"use client";

import { useEffect, useState } from "react";
import { useT } from "@/app/i18n/useT";
import { useAppData } from "@/app/context/AppDataContext";
import { authClient, authMessage } from "@/app/lib/auth-client";
import { initials } from "@/app/lib/data";
import { Field, Input } from "@/app/components/ui";
import SettingsCard from "@/app/components/settings/SettingsCard";

const label = "text-sm leading-5 font-bold text-gray-700";

type User = typeof authClient.$Infer.Session.user;

function ProfileForm({ user }: { user: User }) {
  const t = useT();
  const { notify } = useAppData();
  const [form, setForm] = useState(() => {
    const [first, ...rest] = user.name.split(" ");
    return { first, last: rest.join(" ") };
  });
  const [avatar, setAvatar] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => () => { if (avatar) URL.revokeObjectURL(avatar); }, [avatar]);

  const save = async () => {
    const next: Record<string, string> = {};
    if (!form.first.trim()) next.first = t("This field is required.");
    setErrors(next);
    if (Object.keys(next).length) return;
    const { error } = await authClient.updateUser({ name: `${form.first.trim()} ${form.last.trim()}`.trim() });
    notify(t(error ? authMessage(error) : "Changes saved."));
  };
  const pick = (file?: File) => {
    if (!file) return;
    const ok = /^image\/(png|jpeg|gif)$/.test(file.type) && file.size <= 800 * 1024;
    setErrors((e) => ({ ...e, avatar: ok ? "" : t("Choose a JPG, GIF or PNG up to 800K.") }));
    if (ok) setAvatar(URL.createObjectURL(file));
  };
  const text = (key: keyof typeof form, title: string) => (
    <Field label={t(title)} labelClass={label} gap="gap-1" error={errors[key]}>
      {(id) => <Input id={id} size="md" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />}
    </Field>
  );

  return (
    <SettingsCard title={t("My Profile")} subtitle={t("Update your personal information.")} action={t("Save Changes")} onSubmit={save}>
      <div className="flex items-center gap-6">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt={t("Your avatar")} className="h-20 w-20 shrink-0 rounded-full object-cover shadow-md" />
        ) : (
          <span aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-white bg-orange-100 text-2xl font-bold text-orange-600 shadow-md">{initials(user.name)}</span>
        )}
        <div>
          <label className="cursor-pointer rounded text-sm leading-5 font-bold text-orange-600 hover:underline focus-within:outline-2 focus-within:outline-brand">
            {t("Change Avatar")}
            <input type="file" accept="image/png,image/jpeg,image/gif" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          <p className="mt-1 text-xs leading-4 text-gray-500">{t("JPG, GIF or PNG. Max size 800K")}</p>
          {errors.avatar && <p role="alert" className="mt-1 text-xs text-red-600">{errors.avatar}</p>}
        </div>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {text("first", "First Name")}
        {text("last", "Last Name")}
        <Field label={t("Email Address")} labelClass={label} gap="gap-1" className="sm:col-span-2" hint={t("Your login email cannot be changed here yet.")}>
          {(id) => <Input id={id} size="md" readOnly className="bg-gray-50! text-gray-500!" value={user.email} />}
        </Field>
        <Field label={t("Job Title")} labelClass={label} gap="gap-1" className="sm:col-span-2" hint={t("Your role is managed by the super admin.")}>
          {(id) => <Input id={id} size="md" readOnly className="bg-gray-50! text-gray-500!" value={user.jobTitle || t("Organization Admin")} />}
        </Field>
      </div>
    </SettingsCard>
  );
}

export default function ProfileSettingsPage() {
  const { data } = authClient.useSession();
  return data ? <ProfileForm key={data.user.id} user={data.user} /> : null;
}
