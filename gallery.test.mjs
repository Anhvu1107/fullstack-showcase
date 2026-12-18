import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
const read = (f) => readFileSync(f, "utf8");
const projects = JSON.parse(read("projects.json"));
test("ten independent local ports and repositories", () => {
  assert.equal(projects.length, 10);
  assert.equal(new Set(projects.map((p) => p.port)).size, 10);
  assert.equal(new Set(projects.map((p) => p.source)).size, 10);
  for (const language of ["index.html", "vi.html"]) {
    const page = read(language);
    const locale = language === "vi.html" ? "vi" : "en";
    assert.equal(read("pages/" + language), page);
    assert.equal(page.match(/class="launch"/g).length, 10);
    assert.doesNotMatch(page, /<h1|id="identity"|href="\/apps\//);
    for (const p of projects) {
      const card = page.split('id="' + p.slug + '"')[1].split("</article>")[0];
      assert.equal(
        card.split('href="' + p.overview + "?lang=" + locale + '"').length,
        3,
      );
      assert.equal(card.split('href="' + p.source + '"').length, 3);
      assert.equal(p.overview, "https://anhvu1107.github.io/" + p.slug + "/");
      assert.equal(p.source, "https://github.com/Anhvu1107/" + p.slug);
      assert.ok(readFileSync("shots/" + p.slug + ".png").length > 5000);
    }
  }
});

test("old bookmarks lead directly to individual products", () => {
  for (const p of projects) {
    const f = "pages/apps/" + p.slug + "/index.html";
    if (existsSync(f)) assert.ok(read(f).includes("0;url=" + p.overview));
  }
});
