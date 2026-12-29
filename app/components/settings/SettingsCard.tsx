"use client";

import React from "react";
import { Button, Card } from "../ui";

export default function SettingsCard({ title, subtitle, action, onSubmit, children }: {
  title: string; subtitle: string; action: string; onSubmit: () => void; children: React.ReactNode;
}) {
  return (
    <Card className="border-gray-200!">
      <form noValidate onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 sm:p-6">
          <div className="min-w-0"><h2 className="text-lg leading-7 font-bold">{title}</h2><p className="text-sm text-gray-500">{subtitle}</p></div>
          <Button type="submit" className="h-9 px-4 rounded-lg text-sm font-bold">{action}</Button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </form>
    </Card>
  );
}
