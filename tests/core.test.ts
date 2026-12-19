import { it, expect } from "vitest";
import {
  validateLesson,
  validateTree,
  program,
  book,
  svg,
  math,
  permit,
  signatures,
  neighbours,
  inventory,
} from "../src/model";
import { lift, radians } from "../src/science";
import { mkdirSync, writeFileSync } from "node:fs";
it("reconciles all category and section boundaries", () => {
  expect(inventory.map((x) => x.section)).toEqual(
    program.nodes
      .filter((x) => x.kind === "concept")
      .map((x) =>
        x.id[2] === "g"
          ? [1, 1, 2, 2, 3, 4][Number(x.id[3]) - 1]
          : ({ m: 1, f: 2, o: 2, a: 3, s: 4, p: 5 } as Record<string, number>)[
              x.id[2]
            ],
      ),
  );
  expect(
    inventory
      .filter((x) => x.page === 3)
      .every((x) => /^p[456]/.test(x.locator)),
  ).toBe(true);
});
for (const [key, value] of Object.entries({
  year: 2026,
  category: "special",
  parentId: "c-g1-1",
  sourceItemIds: [],
  id: "m",
  availability: "published",
  slug: "../x",
  title: "<script>",
})) {
  it("reject tree " + key, () => {
    const copy = structuredClone(program);
    Object.assign(
      copy.nodes.find((x) => x.id === "c-g1-1")!,
      { [key]: value },
    );
    expect(() => validateTree(copy)).toThrow();
  });
}
it("T-022 rejects active markup, bad math and unsafe references", () => {
  for (const tex of [
    "\\htmlClass{x}{y}",
    "\\href{https://example.org}{x}",
    "\\bogus{",
  ])
    expect(() => math(tex)).toThrow();
  for (const bad of ["<script/>", '<path onclick="x"/>', '<image href="x"/>'])
    expect(() => validateLesson(book, bad)).toThrow();
  const copy = structuredClone(book);
  copy.chapter.references[0].url = "javascript:alert(1)";
  expect(() => validateLesson(copy, svg)).toThrow();
});
it("reject reversed ranges and unknown options", () => {
  for (const [i, patch] of [
    [2, { maximum: -1 }],
    [0, { correctOptionIds: ["Z"] }],
  ] as const) {
    const copy = structuredClone(book);
    Object.assign(copy.questions[i].answer, patch);
    expect(() => validateLesson(copy, svg)).toThrow();
  }
});
it("T-006 deny stale, missing prerequisite and out-of-order signoff", () => {
  expect(permit([])).toBe(0);
  expect(permit(signatures)).toBe(2);
  for (const bad of [
    [signatures[1]],
    [{ ...signatures[0], revision: 5 }],
    [signatures[0], { ...signatures[1], sha256: "stale" }],
  ])
    expect(() => permit(bad)).toThrow();
});
it("navigate both ways and skip unavailable neighbour", () => {
  const list = ["x", "y", "z"].map((id, order) => ({
    id,
    order,
    available: true,
  }));
  expect(neighbours(list, "y")).toEqual({ previous: list[0], next: list[2] });
  list[1].available = false;
  expect(neighbours(list, "x").next).toBe(list[2]);
  expect(neighbours(list, "z").previous).toBe(list[0]);
  expect(neighbours(list, "z").next).toBeUndefined();
});
it("T-003 projections and original checks", () => {
  const rows: number[][] = [];
  for (const [a, z, reference] of [
    [-5, 0, -0.54831],
    [0, 0, 0],
    [2, 0, 0.21932],
    [5, 0, 0.54831],
    [8, 0, 0.8773],
    [3, -2, 0.54831],
    [-2, -2, 0],
  ]) {
    const actual = lift(radians(a), radians(z));
    rows.push([a, z, reference, actual, actual - reference]);
    expect(Math.abs(actual - reference)).toBeLessThan(1e-5);
  }
  // Compare the direct formula to a separate degrees-based expression.
  let maximum = 0;
  for (let i = -500; i <= 500; i++) {
    const a = i / 67,
      z = Math.sin(i) * 2;
    maximum = Math.max(
      maximum,
      Math.abs(
        lift(radians(a), radians(z)) - ((a - z) * 9.869604401089358) / 90,
      ),
    );
  }
  expect(maximum).toBeLessThan(1e-14);
  for (const x of [NaN, Infinity, -Infinity]) expect(() => lift(x)).toThrow();
  expect(lift(radians(2)) * 540 * 0.5).toBeCloseTo(59.22, 2);
  expect(1 - (0.4 * 90) / Math.PI ** 2).toBeCloseTo(-2.648, 3);
  let shift = 0;
  for (let i = 0; i < 4096; i++) {
    const c = Math.cos((Math.PI * (i + 0.5)) / 4096);
    shift += (0.08 * c * (1 - c)) / 4096;
  }
  expect(Math.abs(shift + 0.04)).toBeLessThan(1e-13);
  expect(lift(0, shift)).toBeCloseTo(0.25133, 5);
  const [mc, ms, nat] = book.questions;
  expect(mc.answer).toEqual({ correctOptionIds: ["B"] });
  expect(ms.answer).toEqual({
    correctOptionIds: ["A", "C"],
    evaluation: "exact-set",
  });
  expect(lift(radians(2)) - lift(radians(-1))).toBeCloseTo(0.329, 4);
  const value = lift(radians(-1), radians(-4));
  expect(
    "minimum" in nat.answer &&
      nat.answer.minimum <= value &&
      nat.answer.maximum >= value,
  ).toBe(true);
  mkdirSync("evidence", { recursive: true });
  writeFileSync(
    "evidence/science.json",
    JSON.stringify({ rows, maximum, shift, value }, null, 2),
  );
});
