import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch(
  process.env.CHROME
    ? { executablePath: process.env.CHROME, args: ["--disable-gpu"] }
    : {},
);
try {
  const p = await browser.newPage(),
    errors = [];
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("request", (r) => {
    if (r.url().startsWith("http")) errors.push(r.url());
  });
  await p.goto(pathToFileURL("evidence/ILAE-private-review.html").href);
  const frame = p.frameLocator("iframe");
  await frame.locator(".action").click();
  await frame
    .locator("summary")
    .filter({ hasText: "Aerodynamics" })
    .first()
    .click();
  await frame.locator("li a").click();
  await frame.locator("#level").selectOption("4");
  assert.equal(await frame.locator("math").count(), 13);
  await frame.locator("#normal").click();
  await frame.locator("#large a").click();
  await frame.locator(".check summary").first().click();
  assert.equal(await frame.locator(".check details[open]").count(), 1);
  assert.deepEqual(errors, []);
  console.log("Local preview passed");
} finally {
  await browser.close();
}
