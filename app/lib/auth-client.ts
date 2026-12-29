import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { Auth } from "@/server/auth";

export const authClient = createAuthClient({ plugins: [inferAdditionalFields<Auth>()] });

/** Turns an auth error into text for the user. Unknown problems get a general message. */
export function authMessage(error: { code?: string; status?: number } | null | undefined) {
  if (error?.status === 429) return "Too many attempts. Wait a minute and try again.";
  switch (error?.code) {
    case "INVALID_EMAIL_OR_PASSWORD": return "Wrong email or password.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL": return "An account with this email already exists.";
    case "INVALID_PASSWORD": return "The current password is wrong.";
    case "INVALID_TOKEN": return "This reset link is invalid or has expired.";
    case "EMAIL_NOT_CONFIGURED": return "Email sending is not connected yet.";
    case "PROVIDER_NOT_FOUND": return "Google sign-in is not connected yet.";
    default: return "Something went wrong. Please try again.";
  }
}

/** Only follows ?next= to a page on this site. */
export function afterLogin(fallback = "/organizations") {
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next) return fallback;
  const url = new URL(next, window.location.origin);
  return url.origin === window.location.origin ? url.pathname + url.search : fallback;
}
