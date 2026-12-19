import { test, expect } from "vitest";
import {
  resolveScene,
  supportedVariants,
} from "../../src/visuals/sceneRegistry";
import { lessons } from "../../src/content";
test.each(lessons)(
  "resolves $id and rejects unrecognized variants",
  (lesson) => {
    expect(lesson.steps.map((s) => s.variant)).toEqual(
      supportedVariants[lesson.steps[0].scene],
    );
    for (const step of lesson.steps)
      expect(resolveScene(step.scene, step.variant)).toBeDefined();
    expect(resolveScene(lesson.id, "missing")).toBeUndefined();
    expect(resolveScene("__proto__", "missing")).toBeUndefined();
  },
);
