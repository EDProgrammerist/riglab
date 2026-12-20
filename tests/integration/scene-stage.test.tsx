import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { SceneStage } from "../../src/visuals/SceneStage";
import { App } from "../../src/app/App";
import { lessons } from "../../src/content";
const first = lessons[0].steps[0];
test("registered anatomy has a title and text equivalent", () => {
  render(<SceneStage step={first} reducedMotion />);
  expect(
    screen.getByRole("img", { name: first.title }),
  ).toHaveAccessibleDescription(first.diagramDescription);
});
test.each([{ scene: "invalid" }, { variant: "bad" }])(
  "unsupported scene or state %j",
  (change) => {
    render(<SceneStage step={{ ...first, ...change }} reducedMotion />);
    expect(screen.getByText(/diagram unavailable/i)).toBeVisible();
    expect(screen.getByText(first.diagramDescription)).toBeVisible();
  },
);
test("manual navigation updates diagram", () => {
  render(
    <MemoryRouter initialEntries={["/learn/pc-anatomy"]}>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Find the board" }));
  expect(
    screen.getByRole("img", { name: "Find the board" }),
  ).toHaveAccessibleDescription(lessons[0].steps[1].diagramDescription);
});

test("assembly comparison updates the diagram equivalent and resets on seek", async () => {
  render(
    <MemoryRouter initialEntries={["/learn/assemble-pc"]}>
      <App />
    </MemoryRouter>,
  );
  const open = () =>
    fireEvent.click(
      screen.getByRole("button", { name: "Plan board components" }),
    );
  open();
  const diagram = await screen.findByRole("img", {
    name: "Plan board components",
  });
  expect(diagram).toHaveAccessibleDescription(/above/i);
  fireEvent.click(screen.getByRole("button", { name: "Seat parts" }));
  expect(diagram).toHaveAccessibleDescription(/CPU is seated/i);
  fireEvent.click(
    screen.getByRole("button", { name: "Match mounting points" }),
  );
  open();
  expect(
    screen.getByRole("img", { name: "Plan board components" }),
  ).toHaveAccessibleDescription(/above/i);
});
