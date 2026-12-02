import { db, isDbConfigured } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const deployment = { commit: process.env.VERCEL_GIT_COMMIT_SHA ?? null, node: process.versions.node };
  if (!isDbConfigured()) {
    return Response.json({ ok: true, app: "up", ...deployment, database: "not_configured" });
  }
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, app: "up", ...deployment, database: "up" });
  } catch {
    return Response.json({ ok: true, app: "up", ...deployment, database: "unreachable" }, { status: 200 });
  }
}
