import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
import { getLesson, getNextLesson, lessons } from "../../src/content";
import { validateLessons } from "../../src/content/validate";
import { supportedVariants } from "../../src/visuals/sceneRegistry";
test("ordered_next_lesson", () => {
  expect(validateLessons(lessons, supportedVariants)).toEqual([]);
  expect(getNextLesson("pc-anatomy")?.id).toBe("cpu-basics");
  expect(getNextLesson("assemble-pc")).toBeUndefined();
});
test("unknown_lesson_returns_undefined", () => {
  expect(getLesson("missing")).toBeUndefined();
  expect(getNextLesson("missing")).toBeUndefined();
});
test.each(lessons)(
  "lesson_deep_link_and_active_navigation $id",
  ({ id, title }) => {
    render(
      <MemoryRouter initialEntries={["/learn/" + id]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: title })).toBeVisible();
    expect(screen.getByRole("link", { name: title })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
);
test("invalid_lesson_has_return_link", () => {
  render(
    <MemoryRouter initialEntries={["/learn/invalid"]}>
      <App />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("link", { name: /return to course/i }),
  ).toHaveAttribute("href", "/");
});
