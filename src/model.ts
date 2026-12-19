import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { z } from "zod";
import katex from "katex";
import assert from "node:assert/strict";
const id = z.string().regex(/^[a-z][a-z0-9-]*$/);
const str = z
  .string()
  .trim()
  .min(1)
  .max(2500)
  .regex(/^[^<>]*$/);
const positive = z.number().int().positive();
const common = {
  id,
  title: str,
  slug: id,
  status: z.literal("review"),
  schemaVersion: z.literal(1),
  revision: positive,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  credits: str,
  license: str,
};
const node = z.strictObject({
  id,
  title: str,
  slug: id,
  kind: z.enum(["subject", "module", "concept"]),
  year: z.literal(2027),
  parentId: id.nullable(),
  category: z.enum(["mixed", "GA", "core", "special"]),
  sourceItemIds: z.array(str),
  lessonIds: z.array(id),
  order: positive,
  availability: z.enum(["outline", "candidate"]),
});
export type NodeRecord = z.infer<typeof node>;
const programme = z.strictObject({
  ...common,
  language: z.literal("en"),
  description: str,
  discipline: str,
  syllabusVersion: z.literal(2027),
  subjectIds: z.array(id).length(7),
  nodes: z.array(node),
});
const refs = z
  .array(
    z.strictObject({
      title: str,
      url: z.url({ protocol: /^https$/, hostname: /^(web|ocw)\.mit\.edu$/ }),
    }),
  )
  .min(2);
const level = z.number().int().min(0).max(5);
const meta = {
  id,
  schemaVersion: z.literal(1),
  audiences: z.array(level).min(1),
};
function block<T extends string, D extends z.ZodRawShape>(type: T, data: D) {
  return z.strictObject({
    ...meta,
    type: z.literal(type),
    data: z.strictObject(data),
  });
}
const blocks = z.discriminatedUnion("type", [
  block("heading", { text: str }),
  block("paragraph", { text: str, ref: z.union([id, z.literal("")]) }),
  block("formulaReference", { formulaId: id }),
  block("focus", { title: str, text: str }),
  block("question", { questionId: id }),
  block("figure", { assetId: id }),
  block("variables", { formulaId: id }),
]);
const subjectId = z.literal("a");
const chapter = z.strictObject({
  ...common,
  programmeId: z.literal("programme-gate-ae"),
  subjectId,
  moduleId: z.literal("a4"),
  order: positive,
  learningLevels: z.array(level),
  estimatedReadingMinutes: positive,
  prerequisiteIds: z.array(id).min(1),
  learningObjectives: z.array(str).min(3),
  blocks: z.array(blocks),
  relatedQuestionIds: z.array(id),
  references: refs,
});
const formula = z.strictObject({
  ...common,
  latex: str,
  variables: z
    .array(
      z.strictObject({
        symbol: str,
        description: str,
        unit: str,
        dimensions: str,
      }),
    )
    .min(1),
  assumptions: z.array(str).min(1),
  usage: str,
  derivationId: id,
  subjectId,
  relatedIds: z.array(id),
  references: refs,
});
const prose = z.strictObject({ markdown: str });
const question = z.strictObject({
  ...common,
  type: z.enum(["MCQ", "MSQ", "NAT"]),
  subjectId,
  topicId: z.literal("c-a4-6"),
  difficulty: z.literal("moderate"),
  learningLevel: level,
  marks: z.literal(1),
  negativeMarks: z.strictObject({
    numerator: z.number().int(),
    denominator: positive,
  }),
  statement: prose,
  options: z.array(
    z.strictObject({ id: z.string().regex(/^[A-Z]$/), text: str }),
  ),
  answer: z.union([
    z.strictObject({
      correctOptionIds: z.array(str).min(1),
      evaluation: z.literal("exact-set").optional(),
    }),
    z.strictObject({ minimum: z.number(), maximum: z.number(), unit: str }),
  ]),
  hints: z.array(str).min(2),
  solution: prose,
  estimatedTimeSeconds: positive,
  source: z.strictObject({
    type: z.literal("original"),
    year: z.literal(2026),
    reference: str,
  }),
});
const lesson = z.strictObject({
  chapter,
  formulas: z.array(formula).min(1),
  questions: z.array(question).length(3),
  asset: z.strictObject({
    assetId: id,
    type: z.literal("svg"),
    pathOrProviderId: z.literal("src/content/section.svg"),
    title: str,
    alt: str,
    caption: str,
    creator: str,
    source: str,
    rights: str,
    credit: str,
    bytes: positive,
    digest: str,
    offlineAllowed: z.literal(false),
    width: z.literal(760),
    height: z.literal(340),
  }),
});
export type Question = z.infer<typeof question>;
export function math(tex: string, displayMode = true) {
  assert(
    !/\\(?:href|url|html|include|def|newcommand|class|style|require|trust)/i.test(
      tex,
    ),
    "Remove unsafe TeX commands",
  );
  return katex.renderToString(tex, {
    displayMode,
    trust: false,
    strict: "error",
    throwOnError: true,
    maxExpand: 200,
    maxSize: 10,
    output: "htmlAndMathml",
  });
}
export function unique(items: string[]) {
  assert.equal(
    new Set(items).size,
    items.length,
    "Remove duplicate IDs, orders or slugs",
  );
}
export const hash = (s: string | Buffer) =>
  createHash("sha256").update(s).digest("hex");
export const read = (f: string) => readFileSync(f, "utf8");
const json = (path: string) => JSON.parse(read(path));
export const treePath = "src/content/syllabi/gate-ae/2027.json";
export const lessonPath = "src/content/lesson.json";
export const inventory = z
  .array(
    z.strictObject({
      id: str,
      year: z.literal(2027),
      issuer: z.literal("IIT Madras"),
      document: z.enum(["AE", "GA"]),
      page: positive,
      section: positive,
      subsection: str,
      locator: str,
      concept: str,
      category: z.enum(["GA", "core", "special"]),
      targetNodeIds: z.array(id).length(1),
      reviewStatus: str,
      verified: z.iso.date(),
      url: z.url(),
    }),
  )
  .length(296)
  .parse(json("docs/inventory-2027.json"));
export function validateTree(raw: unknown) {
  const p = programme.parse(raw),
    n = p.nodes;
  assert.equal(p.id, "programme-gate-ae");
  unique(n.map((r) => r.id));
  unique(n.map((r) => r.slug));
  unique(n.map((r) => r.parentId + "-" + r.order));
  unique(inventory.map((r) => r.id));
  assert.deepEqual(
    n.filter((r) => r.kind === "subject").map((r) => r.id),
    p.subjectIds,
  );
  const leaves = n.filter((r) => r.kind === "concept");
  assert.equal(leaves.length, inventory.length);
  for (const r of n) {
    const parent = n.find((a) => a.id === r.parentId);
    const check =
      treePath + " " + r.id + " check parent, category and lesson mapping";
    if (r.kind !== "concept") {
      assert(
        n.some((x) => x.parentId === r.id),
        check,
      );
      assert(!r.sourceItemIds.length, check);
      assert(
        r.kind === "subject"
          ? r.parentId === null &&
              r.category === (r.id === "g" ? "GA" : "mixed")
          : parent?.kind === "subject",
        check,
      );
    } else {
      const s = inventory.find((x) => x.id === r.sourceItemIds[0]);
      assert(
        s &&
          r.sourceItemIds.length === 1 &&
          s.targetNodeIds[0] === r.id &&
          s.category === r.category &&
          parent?.kind === "module" &&
          parent.category === r.category &&
          parent.id === s.locator.split(".")[0] &&
          parent.parentId === parent.id[0],
        check,
      );
      assert.equal(
        s.url,
        "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/" +
          s.document +
          "_GATE2027_Syllabus.pdf#page=" +
          s.page,
      );
      assert.equal(s.document, r.category === "GA" ? "GA" : "AE");
    }
    assert.deepEqual(r.lessonIds, r.id === "c-a4-6" ? ["ch-001"] : [], check);
    assert.equal(
      r.availability,
      r.lessonIds.length ? "candidate" : "outline",
      check,
    );
  }
  return p;
}
export function validateLesson(raw: unknown, svg: string) {
  const l = lesson.parse(raw),
    { chapter: c, formulas: f, questions: q, asset: a } = l;
  assert.equal(c.id, "ch-001");
  assert.deepEqual(c.learningLevels, [0, 1, 2, 3, 4, 5]);
  assert(
    !/<(?!\/?(?:svg|title|rect|defs|marker|path|g|text)\b)|\bon\w+\s*=|href|style\s*=|url\((?!#end\))|javascript:|&[#\w]/i.test(
      svg,
    ),
    "section.svg must use reviewed static shapes only",
  );
  assert.equal(hash(svg), a.digest);
  assert.equal(Buffer.byteLength(svg), a.bytes);
  const all = [c, ...f, ...q];
  unique(all.map((x) => x.slug));
  unique([...all, ...c.blocks, ...program.nodes].map((x) => x.id));
  for (const x of c.prerequisiteIds)
    assert(
      program.nodes.some((r) => r.id === x && r.kind === "concept"),
      x,
    );
  assert.equal(a.assetId, "fig-1");
  assert.equal(c.blocks.filter((b) => b.type === "figure").length, 1);
  assert.equal(c.blocks.filter((b) => b.type === "variables").length, 1);
  assert.equal(c.blocks.filter((b) => b.type === "focus").length, 6);
  assert.deepEqual(
    c.blocks.filter((b) => b.type === "heading").map((b) => b.id),
    [
      "geometry",
      "symbols",
      "flow",
      "fourier",
      "result",
      "examples",
      "limits",
      "checks",
      "recap",
    ],
  );
  const ids = f.map((x) => x.id);
  assert.deepEqual(ids, [
    "tangent",
    "sheet",
    "map",
    "series",
    "pv",
    "constant",
    "harmonic",
    "circulation",
    "force",
    "coefficient",
    "zero",
    "lift",
  ]);
  const displays = c.blocks.flatMap((x) =>
    x.type === "formulaReference" ? [x.data.formulaId] : [],
  );
  assert.deepEqual(displays, ids);
  for (const x of f) {
    try {
      math(x.latex);
    } catch (e) {
      throw Error(lessonPath + " " + x.id + " repair latex: " + e);
    }
    assert(
      c.blocks.some((b) => b.type === "heading" && b.id === x.derivationId),
    );
    x.relatedIds.forEach((i) => assert(ids.includes(i)));
  }
  for (const b of c.blocks) {
    if (b.type === "paragraph" && b.data.ref)
      assert(ids.includes(b.data.ref), b.id);
    if (b.type === "variables") assert(ids.includes(b.data.formulaId));
    if (b.type === "figure") assert.equal(b.data.assetId, a.assetId);
    if (b.type !== "focus") assert.deepEqual(b.audiences, c.learningLevels);
  }
  assert.deepEqual(
    c.blocks.flatMap((b) => (b.type === "focus" ? b.audiences : [])),
    c.learningLevels,
  );
  assert.deepEqual(
    q.map((x) => x.id),
    c.relatedQuestionIds,
  );
  assert.deepEqual(
    c.blocks.flatMap((b) => (b.type === "question" ? [b.data.questionId] : [])),
    c.relatedQuestionIds,
  );
  unique(q.map((x) => x.type));
  for (const x of q) {
    const ans = x.answer,
      opts = x.options.map((y) => y.id);
    unique(opts);
    assert.deepEqual(
      x.negativeMarks,
      x.type === "MCQ"
        ? { numerator: 1, denominator: 3 }
        : { numerator: 0, denominator: 1 },
    );
    if (x.type === "NAT")
      assert(
        "minimum" in ans && ans.minimum <= ans.maximum && !opts.length,
        x.id,
      );
    else {
      assert(
        "correctOptionIds" in ans &&
          opts.length > 1 &&
          ans.correctOptionIds.every((i) => opts.includes(i)),
        x.id,
      );
      unique(ans.correctOptionIds);
      assert(
        x.type === "MCQ"
          ? ans.correctOptionIds.length === 1 && !ans.evaluation
          : ans.evaluation === "exact-set",
      );
    }
  }
  return l;
}
export const program = validateTree(json(treePath)),
  svg = read("src/content/section.svg");
export const book = validateLesson(json(lessonPath), svg);
export const { chapter: ch, questions, formulas, asset } = book;
export const signatures = [
  { id: program.id, revision: program.revision, sha256: hash(read(treePath)) },
  {
    id: ch.id,
    revision: ch.revision,
    sha256: hash(read(treePath) + read(lessonPath) + svg),
  },
];
export function permit(list: unknown) {
  assert(Array.isArray(list) && list.length <= 2, "Invalid approvals.json");
  assert.deepEqual(
    list,
    signatures.slice(0, list.length),
    "Stale approvals.json. Clear affected entries and repeat review.",
  );
  return list.length;
}
export const approved = permit(json("approvals.json"));
export const children = (id: string | null) =>
  program.nodes
    .filter((r) => r.parentId === id)
    .sort((a, b) => a.order - b.order);
export const subjects = children(null);
export const get = (id: string) => program.nodes.find((r) => r.id === id)!;
export const root = "/learn/" + program.slug + "/";
export const route = (s: NodeRecord) => root + s.slug + "/";
export const path =
  route(get(ch.subjectId)) + get(ch.moduleId).slug + "/" + ch.slug + "/";
export function neighbours<
  T extends { id: string; order: number; available: boolean },
>(list: T[], id: string) {
  const ordered = list
    .filter((x) => x.available)
    .sort((a, b) => a.order - b.order);
  const i = ordered.findIndex((x) => x.id === id);
  return {
    previous: i > 0 ? ordered[i - 1] : undefined,
    next: i >= 0 ? ordered[i + 1] : undefined,
  };
}
