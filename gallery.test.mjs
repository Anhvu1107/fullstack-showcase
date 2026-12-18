import { readFileSync, readdirSync, existsSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
const markup = readFileSync("index.html", "utf8");
test("Vietnamese and English guides cover the same demos and source links", () => {
  const vi = readFileSync("vi.html", "utf8");
  assert.ok(vi.includes('lang="vi"'));
  const targets = (s) =>
    [...s.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(targets(vi), targets(markup));
  for (const file of [markup, vi])
    assert.equal(file.match(/class="try"/g).length, 10);
});
test("ten unique projects have local screenshots and links", () => {
  const projects = Array.from(
    markup.matchAll(
      /<article\s+[^>]*id="([\w-]+)"[^>]*>([\s\S]*?)<\/article>/g,
    ),
  );
  assert.equal(new Set(projects.map((m) => m[1])).size, 10);
  for (const [, slug, card] of projects) {
    assert.ok(existsSync("shots/" + slug + ".png"));
    assert.ok(card.includes("https://github.com/Anhvu1107/"));
    assert.ok(card.includes("https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/" + slug + "/"));
  }
});
test("all local workspaces have a matching project card", () => {
  for (const slug of readdirSync("apps")) {
    assert.ok(markup.includes("/apps/" + slug + "/"));
    assert.ok(markup.includes("/tree/main/apps/" + slug + '"'));
    assert.ok(existsSync("apps/" + slug + "/README.md"));
  }
});
