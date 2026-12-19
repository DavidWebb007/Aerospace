import {
  mkdtempSync,
  cpSync,
  symlinkSync,
  writeFileSync,
  rmSync,
  readFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { signatures } from "../src/model.ts";
import assert from "node:assert/strict";
const temp = mkdtempSync(tmpdir() + "/ilae-");
try {
  for (const file of [
    "package.json",
    "tsconfig.json",
    "public",
    "astro.config.mjs",
    "src",
    "scripts",
    "docs/inventory-2027.json",
  ])
    cpSync(file, temp + "/" + file, { recursive: true });
  symlinkSync(resolve("node_modules"), temp + "/node_modules", "dir");
  for (const n of [2, 1, 0]) {
    writeFileSync(
      temp + "/approvals.json",
      JSON.stringify(signatures.slice(0, n)),
    );
    execFileSync(process.execPath, ["scripts/build.mjs"], {
      cwd: temp,
      stdio: "inherit",
    });
    assert.equal(
      JSON.parse(readFileSync(temp + "/evidence/dist.json")).scope,
      n,
    );
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
