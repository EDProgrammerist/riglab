import { test, expect, afterEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
import { useProgress } from "../../src/stores/progressStore";
afterEach(() => {
  useProgress.setState(useProgress.getInitialState());
  localStorage.clear();
});
test("final_step_requires_explicit_completion", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/learn/pc-anatomy"]}>
      <App />
    </MemoryRouter>,
  );
  expect(screen.queryByRole("button", { name: "Mark complete" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Review the build" }));
  expect(screen.getByRole("button", { name: "Progress 0/8" })).toBeVisible();
  await user.click(screen.getByRole("button", { name: "Mark complete" }));
  expect(screen.getByRole("button", { name: "Progress 1/8" })).toBeVisible();
  expect(screen.getByRole("link", { name: /Next lesson/ })).toHaveAttribute(
    "href",
    "/learn/cpu-basics",
  );
});
test("completion_idempotent", () => {
  const { markComplete } = useProgress.getState();
  markComplete("pc-anatomy");
  markComplete("pc-anatomy");
  markComplete("alien");
  expect(useProgress.getState().data.completedLessonIds).toEqual([
    "pc-anatomy",
  ]);
});
