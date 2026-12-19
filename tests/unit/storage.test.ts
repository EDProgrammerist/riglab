import { test, expect, afterEach, vi } from "vitest";
import { load, save } from "../../src/stores/storage";
const defaults = {
  version: 1,
  theme: "system",
  completedLessonIds: [],
} as const;
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});
test("defaults and invalid fields", () => {
  expect(load().data).toEqual(defaults);
  for (const value of [
    "{",
    "null",
    '{"version":2,"theme":"dark"}',
    '{"version":1,"theme":4,"completedLessonIds":"pc-anatomy"}',
  ]) {
    localStorage.setItem("riglab:v1", value);
    expect(load().data).toEqual(defaults);
  }
});
test("deduplicate known lessons and retain valid fields", () => {
  localStorage.setItem(
    "riglab:v1",
    JSON.stringify({
      version: 1,
      theme: "bad",
      completedLessonIds: [4, "missing", "pc-anatomy", "pc-anatomy"],
    }),
  );
  expect(load().data).toEqual({
    ...defaults,
    completedLessonIds: ["pc-anatomy"],
  });
});
test("disabled and full storage", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new DOMException("blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("quota");
  });
  expect(load()).toEqual({ data: defaults, available: false });
  expect(save({ ...defaults, completedLessonIds: [] })).toBe(false);
});
