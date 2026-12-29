import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { getDb } from "./db";
import * as schema from "./db/schema";
import { emailReady, sendEmail } from "./email";
import { env } from "./env";

/** Only these hosts may use login, so reset links can never point somewhere else. */
function allowedHosts() {
  const vercel = [
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_URL,
  ];
  const custom = process.env.APP_HOST?.split(",").map((h) => h.trim());
  const local = process.env.VERCEL ? [] : ["localhost:*"];
  return [...vercel, ...(custom ?? []), ...local].filter((h): h is string => !!h);
}

function createAuth() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
  return betterAuth({
    appName: "Payroll Slips",
    baseURL: { allowedHosts: allowedHosts(), protocol: process.env.VERCEL ? "https" : "auto" },
    secret: env().BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema: {
        user: schema.users,
        session: schema.sessions,
        account: schema.accounts,
        verification: schema.verifications,
        rateLimit: schema.rateLimits,
      },
    }),
    advanced: { database: { generateId: "uuid" } },
    user: {
      additionalFields: { jobTitle: { type: "string", required: false, input: true } },
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) =>
        sendEmail({
          to: user.email,
          subject: "Reset your Payroll Slips password",
          text: `Open this link to choose a new password. It works for one hour.\n\n${url}\n\nIf you did not ask for this, ignore this email.`,
        }),
    },
    socialProviders:
      GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
        ? { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET } }
        : {},
    // Stored in the database because serverless instances do not share memory.
    rateLimit: {
      enabled: process.env.NODE_ENV === "production",
      storage: "database",
      // Per IP address. Ten a minute leaves room for an office that shares one address.
      customRules: { "/sign-in/email": { window: 60, max: 10 } },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        // The same answer for every address, so it does not reveal who has an account.
        if (
          ctx.path === "/request-password-reset" &&
          process.env.NODE_ENV === "production" &&
          !emailReady()
        )
          throw new APIError("SERVICE_UNAVAILABLE", { code: "EMAIL_NOT_CONFIGURED", message: "Email is not configured." });
      }),
    },
    plugins: [nextCookies()], // must stay last
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

export const getAuth = () => (instance ??= createAuth());
export type Auth = ReturnType<typeof createAuth>;
