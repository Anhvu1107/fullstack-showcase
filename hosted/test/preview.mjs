import { Miniflare } from "miniflare";
import { readFileSync } from "node:fs";
export async function preview() {
  const mf = new Miniflare({
    modules: true,
    scriptPath: "dist/server/index.js",
    compatibilityDate: "2026-05-01",
    d1Databases: ["DB"],
    host: "127.0.0.1",
    port: 0,
  });
  try {
    const origin = (await mf.ready).origin;
    const db = await mf.getD1Database("DB");
    for (const statement of readFileSync(
      "drizzle/0000_workspace.sql",
      "utf8",
    ).split("--> statement-breakpoint"))
      await db.prepare(statement.trim()).run();
    return { mf, origin, db };
  } catch (e) {
    await mf.dispose();
    throw e;
  }
}
export const visitor = (name) =>
  name
    ? {
        "oai-authenticated-user-id": "synthetic-" + name,
        "oai-authenticated-user-email": name + "@example.test",
      }
    : {};
