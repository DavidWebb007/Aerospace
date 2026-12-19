import { build } from "astro";
import { resolve } from "node:path";
import { mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { load } from "cheerio";
import {
  program,
  approved,
  signatures,
  read,
  ch,
  inventory,
  root,
  path,
  asset,
  book,
  svg,
  hash,
} from "../src/model.ts";

const privateBuild = process.argv[2] === "review";
assert(!privateBuild || !process.env.CF_PAGES);
process.env.ILAE_PRIVATE = privateBuild ? "yes" : "no";
const out = privateBuild ? "review" : "dist";
const scope = privateBuild ? 2 : approved;
assert.deepEqual(readdirSync("public").sort(), [
  "_headers",
  "notices.txt",
  "orbit.svg",
  "reader.js",
]);
rmSync(out, { recursive: true, force: true });
await build({ outDir: resolve(out) });
const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => resolve(f.parentPath, f.name).slice(resolve(out).length));
const pages = files.filter((f) => f.endsWith(".html"));
assert.equal(pages.length, [6, 15, 16][scope]);
const all = new Map();
let links = 0;
for (const file of files) {
  assert(
    /^\/(?:_astro\/[\w.-]+\.(?:woff2?|ttf|css)|[\w/-]+\.html|_headers|notices\.txt|orbit\.svg|reader\.js)$/.test(
      file,
    ),
    "Unexpected output " + file,
  );
  if (!/\.(ttf|woff2?)$/.test(file)) {
    const html = read(out + file);
    assert(
      !/correctOptionIds|sourceMappingURL|negativeMarks|sha256|ILAE_PRIVATE|ch-001|owner review pending/i.test(
        html,
      ),
      file,
    );
    if (!privateBuild) assert(!html.includes("Private review"));
    if (scope < 2)
      for (const marker of [
        ch.title,
        ch.slug,
        "Effective angle is",
        asset.alt,
        Buffer.from(svg).toString("base64"),
        ...book.questions.map((q) => q.statement.markdown),
        ...ch.blocks
          .filter((b) => b.type === "paragraph")
          .map((b) => b.data.text),
      ])
        assert(
          !html.toLowerCase().includes(marker.toLowerCase()),
          "Draft leak in " + file,
        );
    if (!scope) assert(!html.includes("/learn/"));
    if (file.endsWith(".css"))
      for (const m of html.matchAll(/url\(["']?(\/[^)"']+)/g))
        assert(files.includes(m[1]), m[1]);
    if (file.endsWith(".html")) {
      const $ = load(html);
      assert.equal($("h1").length, 1);
      assert.equal(
        $(
          'script:not([src="/reader.js"]),iframe,object,embed,[onclick],[onload]',
        ).length,
        0,
      );
      const ids = $("[id]")
        .toArray()
        .map((n) => n.attribs.id);
      assert.equal(new Set(ids).size, ids.length);
      all.set(file, $);
    }
  }
}
for (const [file, $] of all) {
  for (const elem of $("[src],[href]").toArray()) {
    const u = elem.attribs.href ?? elem.attribs.src;
    if (/^https:/.test(u)) {
      assert(
        ["gate2027.iitm.ac.in", "web.mit.edu", "ocw.mit.edu"].includes(
          new URL(u).hostname,
        ),
      );
      continue;
    }
    if (u.startsWith("data:")) {
      assert(
        scope === 2 &&
          u ===
            "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64"),
      );
      continue;
    }
    assert(/^[/#]/.test(u) && !u.startsWith("//"));
    const [target, anchor] = u.split("#");
    const dest = target.endsWith("/") ? target + "index.html" : target || file;
    assert(files.includes(dest), file + " missing " + dest);
    if (anchor) assert.equal(all.get(dest)("#" + anchor).length, 1, anchor);
    links++;
  }
}
if (scope) {
  const $ = all.get(root + "index.html");
  for (const item of inventory) {
    const leaf = $("#" + item.targetNodeIds[0]);
    assert.equal(leaf.length, 1, item.id);
    assert(leaf.closest("details").find(".source").attr("href") === item.url);
    assert.equal(
      leaf.find("a").length,
      Number(scope === 2 && item.targetNodeIds[0] === "c-a4-6"),
    );
  }
}
if (scope === 2)
  assert.equal(
    all.get(path + "index.html")("math").length,
    book.formulas.length + 1,
  );
mkdirSync("evidence", { recursive: true });
const report = {
  out,
  scope,
  links,
  files: files.length,
  pages: pages.length,
  reviewedSource: signatures,
  year: program.syllabusVersion,
  mapped: inventory.length,
  bySubject: Object.fromEntries(
    program.subjectIds.map((s) => [
      s,
      inventory.filter((r) => r.locator.startsWith(s)).length,
    ]),
  ),
  candidateChapters: 1,
  approvedChapters: Number(approved === 2),
  renderedChapters: Number(scope === 2),
  homeDigest: hash(read(out + "/index.html")),
};
console.log(report);
writeFileSync("evidence/" + out + ".json", JSON.stringify(report, null, 2));
writeFileSync("evidence/promotion.json", JSON.stringify(signatures, null, 2));
