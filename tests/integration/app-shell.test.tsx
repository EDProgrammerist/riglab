import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
test("app_has_landmarks_and_skip_link", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  expect(screen.getByRole("navigation", { name: "Primary" })).toBeVisible();
  expect(screen.getByRole("link", { name: /skip/i })).toHaveAttribute(
    "href",
    "#" + screen.getByRole("main").id,
  );
});
test("unknown_path_is_recoverable", () => {
  render(
    <MemoryRouter initialEntries={["/missing"]}>
      <App />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { name: /not found/i })).toBeVisible();
  expect(
    screen.getByRole("link", { name: /return to course/i }),
  ).toHaveAttribute("href", "/");
});
