# Backend

The backend lives in this project and runs inside Next.js. The database is PostgreSQL.

## First-time setup

1. `npm install`
2. Create a free PostgreSQL database at neon.com.
3. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL`, `DATABASE_URL_UNPOOLED` and `BETTER_AUTH_SECRET`.
4. `npm run db:migrate` creates the tables.
5. `npm run dev`, then open http://localhost:3000/signup

## Before deploying

Add the same values in Vercel (Settings > Environment Variables) with a different `BETTER_AUTH_SECRET`,
and run the migration against the live database. Without them, login and every protected page fail.

## Where things are

| Path | What it does |
| --- | --- |
| `server/db/schema/` | Database tables |
| `drizzle/` | Migrations. Commit them; never edit one that has already run |
| `server/auth.ts` | Login settings |
| `server/session.ts` | `requireUser()`, the real login check |
| `server/email.ts` | Email sending |
| `proxy.ts` | Quick redirect to `/login`. Not a security check by itself |

## Rules

- Call `requireUser()` at the top of every server action and every function that reads data.
- To change tables: edit the schema, run `npm run db:generate`, read the SQL, then `npm run db:migrate`.
- Never put a secret in code, or in a variable starting with `NEXT_PUBLIC_`.

## Password reset emails

In development the reset link is printed in the terminal. In production, set `RESEND_API_KEY` and `EMAIL_FROM`.
