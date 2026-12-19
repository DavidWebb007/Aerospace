"use strict";
const el = (id) => document.getElementById(id);
const mode = el("mode"),
  level = el("level"),
  tree = el("outline");
let size = 100;
function warn() {
  el("notice").textContent =
    "Storage unavailable. Reading still works here. Allow site storage to keep preferences after reload.";
}
function apply(save = true) {
  document.documentElement.dataset.mode = mode.value;
  document.documentElement.style.fontSize = size + "%";
  el("minus").disabled = size <= 90;
  el("plus").disabled = size >= 150;
  if (level)
    document
      .querySelectorAll("[data-level]")
      .forEach((b) => (b.hidden = b.dataset.level !== level.value));
  if (save)
    try {
      localStorage.setItem(
        "ilae-v1",
        JSON.stringify({
          mode: mode.value,
          size,
          level: level?.value ?? saved.level,
        }),
      );
    } catch {
      warn();
    }
}
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem("ilae-v1") || "{}");
  if (!saved || typeof saved !== "object") {
    saved = {};
    warn();
  }
  if (["Light", "Dark", "Reading"].includes(saved.mode))
    mode.value = saved.mode;
  if ([90, 100, 110, 120, 130, 140, 150].includes(saved.size))
    size = saved.size;
  if (level && /^[0-5]$/.test(saved.level)) level.value = saved.level;
} catch {
  warn();
}
apply(false);
mode.onchange = () => apply();
el("minus").onclick = () => {
  size -= 10;
  apply();
};
el("plus").onclick = () => {
  size += 10;
  apply();
};
el("reset").onclick = () => {
  saved = {};
  size = 100;
  mode.value = "Light";
  if (level) level.value = "3";
  apply();
};
if (level) {
  level.onchange = () => {
    const before = level.getBoundingClientRect().top;
    apply();
    window.scrollBy(0, level.getBoundingClientRect().top - before);
  };
  const wide = matchMedia("(min-width: 960px)");
  tree.open = wide.matches;
  wide.onchange = () => (tree.open = wide.matches);
  tree.onkeydown = (e) => {
    if (e.key === "Escape") {
      tree.open = false;
      tree.querySelector("summary").focus();
    }
  };
  const update = () => {
    el("progress").value =
      scrollY /
      Math.max(1, document.documentElement.scrollHeight - innerHeight);
  };
  addEventListener("scroll", update, { passive: true });
  update();
}
let opened = [];
addEventListener("beforeprint", () => {
  opened = [...document.querySelectorAll("article details:not([open])")];
  opened.forEach((d) => (d.open = true));
});
addEventListener("afterprint", () => opened.forEach((d) => (d.open = false)));
