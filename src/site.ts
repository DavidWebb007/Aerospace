import { approved, ch, path, neighbours } from "./model";
export const review =
  process.env.ILAE_PRIVATE === "yes" && !process.env.CF_PAGES;
export const show = review || approved >= 1;
export const available = review || approved === 2;
export const adjacent = neighbours([{ ...ch, path, available }], ch.id);
export const menu = [
  ["Home", "/"],
  ...(show
    ? [
        ["Programme", "/learn/"],
        ["Syllabus", "/learn/gate-ae/"],
      ]
    : []),
  ["About", "/about/"],
];
