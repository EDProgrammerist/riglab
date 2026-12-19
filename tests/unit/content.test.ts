import { test, expect } from "vitest";
import type { Lesson, SceneKey } from "../../src/content/types";
import { validateLessons } from "../../src/content/validate";
const variants = {
  "pc-anatomy": [
    "meet-system",
    "find-board",
    "compute",
    "keep-data-close",
    "supply-cool",
    "review",
  ],
  "cpu-basics": [
    "cpu-package",
    "fetch-decode",
    "execute",
    "cores-threads",
    "cache",
    "review",
  ],
  "gpu-frame": [
    "game-state",
    "cpu-work",
    "gpu-work",
    "frame-buffer",
    "display",
    "review",
  ],
  motherboard: [
    "board-map",
    "cpu-socket",
    "memory-slots",
    "expansion",
    "storage",
    "review",
  ],
  "memory-storage": ["storage", "load-to-ram", "access", "save", "review"],
  "power-supply": ["power-source", "psu", "power-paths", "capacity", "review"],
  airflow: ["heat", "intake", "heatsink", "exhaust", "review"],
  "assemble-pc": [
    "prepare",
    "board-parts",
    "case-mount",
    "gpu-storage",
    "connections",
    "preflight",
    "review",
  ],
};
const source = {
  title: "Manual",
  supports: "Parts",
  url: "https://example.org",
  reviewedOn: "2026-12-19",
};
const fixtures: Lesson[] = (Object.keys(variants) as SceneKey[]).map(
  (id, i) => ({
    id,
    chapter: i < 3 ? "foundations" : i < 6 ? "components" : "build-cooling",
    title: id,
    summary: "Read",
    estimatedMinutes: 3,
    takeaways: ["Key point"],
    sources: [source],
    steps: variants[id].map((variant) => ({
      variant,
      id: variant,
      scene: id,
      title: variant,
      explanation: "Text",
      diagramDescription: "Picture",
      durationMs: 1000,
    })),
  }),
);
const first = fixtures[0];
function errors(change: Partial<Lesson>) {
  return validateLessons(
    [{ ...first, ...change }, ...fixtures.slice(1)],
    variants,
  ).join(" ");
}
test("catalog_unique_valid_ids", () => expect(errors({})).toBe(""));
test("catalog_rejects_duplicate_missing_and_invalid_steps", () => {
  expect(errors({ id: "cpu-basics" })).toMatch(/duplicate lesson/i);
  expect(errors({ steps: [] })).toMatch(/step count/i);
  expect(errors({ title: " " })).toMatch(/title/i);
  for (const durationMs of [999, 30001]) {
    const message = errors({
      steps: [
        ...first.steps,
        { ...first.steps[0], durationMs, variant: "alien" },
      ],
    });
    for (const pattern of [/duplicate step/i, /duration/i, /variant/i])
      expect(message).toMatch(pattern);
  }
});
test("catalog_rejects_unknown_chapter_and_non_https_source", () => {
  // @ts-expect-error Test an invalid chapter at the validation boundary.
  expect(errors({ chapter: "bad" })).toMatch(/chapter/i);
  expect(
    errors({ sources: [{ ...source, url: "http://example.org" }] }),
  ).toMatch(/https/i);
});
