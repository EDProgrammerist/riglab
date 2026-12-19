import type { Lesson, SceneKey } from "./types";
import { order, chapterOrder } from "./chapters";
export function validateLessons(
  lessons: readonly Lesson[],
  supportedVariants: Readonly<Record<SceneKey, readonly string[]>>,
): string[] {
  const errors: string[] = [];
  if (lessons.length !== order.length) errors.push("Expected eight lessons");
  const ids = new Set<string>();
  lessons.forEach((lesson, i) => {
    const fail = (message: string) => errors.push(lesson.id + " " + message);
    if (ids.has(lesson.id)) fail("duplicate lesson");
    ids.add(lesson.id);
    if (lesson.id !== order[i]) fail("unexpected lesson ID or order");
    if (lesson.chapter !== chapterOrder[i]) fail("invalid chapter");
    if (!lesson.title.trim() || !lesson.summary.trim())
      fail("missing title or summary");
    if (
      !Number.isInteger(lesson.estimatedMinutes) ||
      lesson.estimatedMinutes < 1
    )
      fail("invalid reading time");
    if (!lesson.takeaways.length || lesson.takeaways.some((t) => !t.trim()))
      fail("missing takeaway");
    if (!lesson.sources.length) fail("missing sources");
    for (const source of lesson.sources) {
      if (
        !URL.canParse(source.url) ||
        new URL(source.url).protocol !== "https:"
      )
        fail("expected HTTPS source");
      if (
        !source.title.trim() ||
        !source.supports.trim() ||
        !/^\d{4}-\d{2}-\d{2}$/.test(source.reviewedOn)
      )
        fail("invalid source details");
    }
    if (lesson.steps.length < 4 || lesson.steps.length > 7)
      fail("invalid step count");
    const seen = new Set<string>();
    for (const step of lesson.steps) {
      if (seen.has(step.id)) fail("duplicate step " + step.id);
      seen.add(step.id);
      if (
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(step.id) ||
        !step.title.trim() ||
        !step.explanation.trim() ||
        !step.diagramDescription.trim()
      )
        fail("invalid step " + step.id);
      if (
        step.scene !== lesson.id ||
        !supportedVariants[step.scene]?.includes(step.variant)
      )
        fail("unknown variant " + step.variant);
      if (
        !Number.isInteger(step.durationMs) ||
        step.durationMs < 1000 ||
        step.durationMs > 30000
      )
        fail("invalid duration " + step.id);
    }
  });
  return errors;
}
