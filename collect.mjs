import { cpSync, mkdirSync, readdirSync } from "node:fs";
mkdirSync("dist", { recursive: true });
for (const path of [
  "index.html",
  "vi.html",
  "gallery.png",
  "style.css",
  "filter.js",
  "shots",
])
  cpSync(path, "dist/" + path, { recursive: true });
for (const app of readdirSync("apps"))
  cpSync("apps/" + app + "/demo-dist", "dist/apps/" + app, { recursive: true });
