import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
for (const dir of ["src", "tests", "scripts", "public"]) {
  for (const f of readdirSync(dir, { recursive: true }).map(
    (n) => dir + "/" + n,
  )) {
    if (/\.[mt]?js$/.test(f)) execFileSync(process.execPath, ["--check", f]);
    if (/\.(ts|astro|js|css|mjs)$/.test(f)) {
      const text = readFileSync(f, "utf8");
      if (f === "scripts/lint.mjs") continue;
      assert(
        !/<<<<<<<|>>>>>>>|\beval\s*\(|new Function\(|\.innerHTML\s*=|@ts-ignore/.test(
          text,
        ),
        f,
      );
    }
  }
}
