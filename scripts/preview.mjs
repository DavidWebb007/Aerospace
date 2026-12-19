// Package only an already validated private build for local file viewing.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { read } from "../src/model.ts";
const pages = {},
  styles = {};
const uri = (path, mime) =>
  "data:" +
  mime +
  ";base64," +
  readFileSync("review" + path).toString("base64");
for (const file of readdirSync("review", { recursive: true })) {
  if (file.endsWith(".html"))
    pages["/" + file.replace(/index\.html$/, "")] = read("review/" + file);
  if (file.endsWith(".css"))
    styles["/" + file] = read("review/" + file).replace(
      /url\((\/[^)]+)\)/g,
      (_, s) =>
        "url(" + (s.endsWith("woff2") ? uri(s, "font/woff2") : "data:,") + ")",
    );
}
function run() {
  const frame = document.querySelector("iframe");
  function openPage() {
    const key = decodeURIComponent(location.hash.slice(1)) || "/";
    let html = pages[key] || pages["/404.html"];
    html = html
      .replace(
        /<link rel="stylesheet" href="([^"]+)">/g,
        (_, path) => "<style>" + styles[path] + "</style>",
      )
      .replace("/orbit.svg", image)
      .replace('<script src="/reader.js" defer></script>', "")
      .replace("</body>", "<script>" + reader + "<\/script></body>");
    frame.srcdoc = html;
  }
  frame.onload = () => {
    frame.contentDocument.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      const target = link.getAttribute("href");
      if (target.startsWith("https://")) {
        e.preventDefault();
        window.open(target, "_blank", "noopener,noreferrer");
        return;
      }
      if (target.startsWith("#")) {
        e.preventDefault();
        const doc = frame.contentDocument;
        doc
          .querySelector("#large")
          ?.classList.toggle("expanded", target === "#large");
        const el = doc.getElementById(target.slice(1));
        el?.scrollIntoView();
        el?.focus();
        return;
      }
      e.preventDefault();
      if (target === "/notices.txt") {
        const w = window.open();
        if (w) {
          w.document.body.style.whiteSpace = "pre-wrap";
          w.document.body.textContent = notices;
        }
        return;
      }
      if (location.hash === "#" + target) openPage();
      else location.hash = target;
    });
  };
  window.onhashchange = openPage;
  openPage();
}
const data = {
  pages,
  styles,
  image: uri("/orbit.svg", "image/svg+xml"),
  notices: read("public/notices.txt"),
  reader: read("public/reader.js"),
};
const code =
  "const {pages,styles,image,notices,reader}=" +
  JSON.stringify(data).replaceAll("<", "\\u003c") +
  ";(" +
  run.toString() +
  ")()";
writeFileSync(
  "evidence/ILAE-private-review.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ILAE · private review</title><style>body{margin:0}iframe{display:block;width:100%;height:100dvh;border:0}</style><iframe title="Private candidate"></iframe><script>' +
    code.replaceAll("</script>", "<\\/script>") +
    "</script></html>",
);
