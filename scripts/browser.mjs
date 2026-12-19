import { chromium, firefox, webkit } from "playwright";
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { extname, resolve } from "node:path";
import { path, root, read, approved } from "../src/model.ts";
const headers = Object.fromEntries(
  read("public/_headers")
    .trim()
    .split("\n")
    .slice(1)
    .map((v) => v.trim().split(": ")),
);
const host = async (dir) => {
  const server = createServer((req, res) => {
    let file = resolve(
      dir,
      "." + new URL(req.url, "http://localhost").pathname,
    );
    if (req.url.endsWith("/")) file += "/index.html";
    if (!file.startsWith(resolve(dir) + "/") || !existsSync(file)) {
      file = dir + "/404.html";
      res.statusCode = 404;
    }
    const type =
      {
        ".js": "text/javascript",
        ".css": "text/css",
        ".woff2": "font/woff2",
        ".svg": "image/svg+xml",
        ".html": "text/html",
      }[extname(file)] || "text/plain";
    res.writeHead(res.statusCode, {
      ...headers,
      "Content-Type": type,
      "Content-Encoding": "gzip",
    });
    res.end(gzipSync(readFileSync(file)));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  server.unref();
  return "http://127.0.0.1:" + server.address().port;
};
const review = await host("review"),
  dist = await host("dist");
const results = [],
  errors = [];
for (const engine of [chromium, firefox, webkit]) {
  if (process.env.ENGINE && engine.name() !== process.env.ENGINE) continue;
  const start = Date.now(),
    name = engine.name();
  const b = await engine.launch(
    name === "chromium" && process.env.CHROME
      ? { executablePath: process.env.CHROME, args: ["--disable-gpu"] }
      : {},
  );
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 960 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (
        m.type() === "error" &&
        /content.security.policy|refused to/i.test(m.text())
      )
        errors.push(m.text().slice(0, 150));
    });
    const snap = async (label) => {
      await p.evaluate(() => document.fonts.ready);
      if (name === "chromium")
        await p.screenshot({ path: "evidence/" + label + ".png" });
    };
    const axe = async (label) => {
      if (name !== "chromium") return;
      await p.evaluate(read("node_modules/axe-core/axe.min.js"));
      const issues = await p.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.length,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]),
      );
      if (issues.length) errors.push([label, issues]);
    };
    await p.goto(dist + "/");
    assert.equal(await p.locator("h1").count(), 1);
    assert.equal(
      (await p.goto(dist + path)).status(),
      approved === 2 ? 200 : 404,
    );
    assert.equal((await p.goto(dist + "/missing/")).status(), 404);
    await p.goto(review + "/");
    await snap("home-1440");
    await axe("home");
    await p.keyboard.press("Tab");
    assert(await p.locator(".skip:focus").count());
    await p.keyboard.press("Enter");
    await p.locator(".action").click();
    await p
      .locator("summary")
      .filter({ hasText: "Aerodynamics" })
      .first()
      .click();
    await p.evaluate(() => scrollTo(0, 0));
    await snap("syllabus-1440");
    await axe("tree");
    await p.locator("li a").click();
    await p.waitForURL(review + path);
    assert.equal(await p.locator("math").count(), 13);
    await snap("chapter-1440");
    for (const width of [320, 360, 390, 768, 1280, 1440]) {
      await p.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await p.evaluate(() => scrollTo(0, 0));
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " reflow " + width,
      );
      if (width === 390) {
        await p.locator("#mode").selectOption("Reading");
        await snap("mobile-390");
        await p.locator("#outline>summary").tap();
        await p.locator("#outline>summary").focus();
        await p.keyboard.press("Escape");
        assert(await p.locator("#outline>summary:focus").count());
      }
    }
    for (const mode of ["Reading", "Dark", "Light"]) {
      await p.selectOption("#mode", mode);
      await axe(mode);
    }
    for (let i = 0; i < 6; i++) {
      await p.selectOption("#level", String(i));
      assert.equal(
        await p.locator("[data-level]:visible").getAttribute("data-level"),
        String(i),
      );
    }
    await p.selectOption("#mode", "Dark");
    await p.click("#plus");
    await p.reload();
    assert.equal(await p.inputValue("#level"), "5");
    assert.equal(await p.inputValue("#mode"), "Dark");
    assert.equal(
      await p.evaluate(() => document.documentElement.style.fontSize),
      "110%",
    );
    await p.click("#reset");
    assert.equal(await p.inputValue("#level"), "3");
    await p.setViewportSize({ width: 320, height: 640 });
    await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name + " 200%",
    );
    await p.reload();
    await p.setViewportSize({ width: 844, height: 390 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.setViewportSize({ width: 320, height: 640 });
    await p.locator("#normal").click();
    assert(await p.isVisible("#large"));
    await p.click("#large a");
    for (const d of await p.locator(".check summary").all()) {
      await d.focus();
      await p.keyboard.press("Space");
    }
    assert.equal(await p.locator(".check details[open]").count(), 9);
    await p.setViewportSize({ width: 1280, height: 860 });
    await p.locator("article nav.line a").first().click();
    await p.waitForURL(review + root + "aerodynamics/");
    let metrics = {};
    if (name === "chromium") {
      const cold = await b.newPage({ viewport: { width: 1280, height: 860 } });
      await cold.addInitScript(() => {
        window.results = { cls: 0 };
        for (const type of ["largest-contentful-paint", "layout-shift"])
          new PerformanceObserver((list) => {
            for (const e of list.getEntries())
              if (e.entryType === "layout-shift") {
                if (!e.hadRecentInput) window.results.cls += e.value;
              } else window.results.lcp = e.startTime;
          }).observe({ type, buffered: true });
      });
      await cold.goto(review + path);
      await cold.evaluate(() => document.fonts.ready);
      await cold.waitForTimeout(450);
      metrics = await cold.evaluate(async () => {
        const files = [
          ...performance.getEntriesByType("resource"),
          ...performance.getEntriesByType("navigation"),
        ].map((e) => [e.name.split("/").pop(), e.transferSize]);
        const t = performance.now();
        document.querySelector("#plus").click();
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
        return {
          ...window.results,
          clickToFrames: performance.now() - t,
          files,
          bytes: files.reduce((a, x) => a + x[1], 0),
        };
      });
      await cold.click("#reset");
      await cold.pdf({
        format: "A4",
        path: "evidence/print.pdf",
        margin: { top: "16mm", bottom: "16mm", left: "16mm", right: "16mm" },
      });
    }
    await p.context().setOffline(true);
    await p.selectOption("#mode", "Reading");
    assert.equal(await p.inputValue("#mode"), "Reading");
    await p.context().setOffline(false);
    const denied = await b.newPage();
    await denied.addInitScript(() =>
      Object.defineProperty(window, "localStorage", {
        get() {
          throw Error("Denied");
        },
      }),
    );
    await denied.goto(review + path);
    await denied.click("#plus");
    assert.match(await denied.innerText("#notice"), /unavailable/);
    results.push({
      name,
      version: b.version(),
      ms: Date.now() - start,
      metrics,
    });
    console.log(name, b.version(), errors);
  } finally {
    await b.close();
  }
}
writeFileSync(
  "evidence/" + (process.env.ENGINE || "browser") + ".json",
  JSON.stringify({ results, errors }, null, 2),
);
assert.deepEqual(errors, []);
