import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { D1_SCHEMA_SQL } from "@/lib/d1-schema";

type D1Like = { prepare(sql: string): { run(): Promise<unknown> } };

function statements() {
  return D1_SCHEMA_SQL.replace(/^--.*$/gm, "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) =>
      s
        .replace(/^CREATE TABLE (?!IF NOT EXISTS)/i, "CREATE TABLE IF NOT EXISTS ")
        .replace(/^CREATE UNIQUE INDEX (?!IF NOT EXISTS)/i, "CREATE UNIQUE INDEX IF NOT EXISTS ")
        .replace(/^CREATE INDEX (?!IF NOT EXISTS)/i, "CREATE INDEX IF NOT EXISTS ")
    );
}

export async function POST(req: Request) {
  const token = process.env.DB_INIT_TOKEN;
  if (!token || req.headers.get("x-init-token") !== token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { env } = await getCloudflareContext({ async: true });
  const d1 = (env as { DB?: D1Like }).DB;
  if (!d1) return NextResponse.json({ error: "No D1 DB binding is available." }, { status: 500 });
  const sql = statements();
  for (const statement of sql) await d1.prepare(statement).run();
  return NextResponse.json({ ok: true, statements: sql.length });
}
