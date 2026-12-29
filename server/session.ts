import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "./auth";

/** The signed-in user, checked against the database once per request. */
export const getSession = cache(async () => {
  const requestHeaders = await headers(); // first, so prerendering stops here and needs no env values
  return getAuth().api.getSession({ headers: requestHeaders });
});

/** Call this at the top of every server action and data function that needs a login. */
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}
