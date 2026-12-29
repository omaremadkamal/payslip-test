import { Suspense } from "react";
import { requireUser } from "@/server/session";

async function Check({ children }: { children: React.ReactNode }) {
  await requireUser();
  return children;
}

/** Sends visitors without a valid login to /login. Data functions must still check for themselves. */
export default function RequireUser({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}><Check>{children}</Check></Suspense>;
}
