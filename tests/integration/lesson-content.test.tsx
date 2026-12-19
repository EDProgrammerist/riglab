import { test, expect } from "vitest";
import { lessons } from "../../src/content";
import { render, screen } from "@testing-library/react";
import { SceneStage } from "../../src/visuals/SceneStage";
test("eight ordered lessons have reviewed references", () => {
  expect(lessons.map((l) => l.id)).toEqual([
    "pc-anatomy",
    "cpu-basics",
    "gpu-frame",
    "motherboard",
    "memory-storage",
    "power-supply",
    "airflow",
    "assemble-pc",
  ]);
  for (const lesson of lessons) {
    expect(lesson.steps.length).toBeGreaterThanOrEqual(4);
    expect(lesson.steps.length).toBeLessThanOrEqual(7);
    expect(lesson.sources.length).toBeGreaterThan(0);
    expect(lesson.takeaways.length).toBeGreaterThan(0);
    for (const source of lesson.sources) {
      expect(source.reviewedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(source.supports.trim()).toBeTruthy();
    }
  }
});
test.each(lessons)("changing diagram in $id", async (lesson) => {
  const view = render(<></>);
  const descriptions = new Set();
  for (const step of lesson.steps) {
    view.rerender(<SceneStage step={step} reducedMotion />);
    expect(
      await screen.findByRole("img", { name: step.title }),
    ).toHaveAccessibleDescription(step.diagramDescription);
    descriptions.add(step.diagramDescription);
  }
  expect(descriptions.size).toBe(lesson.steps.length);
});
