import "server-only";
import { attachDatabasePool } from "@vercel/functions";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../env";
import * as schema from "./schema";

type Database = NodePgDatabase<typeof schema>;

// Kept on globalThis so hot reload in development reuses one pool.
const store = globalThis as unknown as { payrollDb?: Database };

export function getDb(): Database {
  if (!store.payrollDb) {
    const pool = new Pool({ connectionString: env().DATABASE_URL, max: 5, idleTimeoutMillis: 5000 });
    // Without a listener, a dropped idle connection would crash the process.
    pool.on("error", (error) => console.error("Database connection lost:", error.message));
    attachDatabasePool(pool);
    store.payrollDb = drizzle(pool, { schema });
  }
  return store.payrollDb;
}
