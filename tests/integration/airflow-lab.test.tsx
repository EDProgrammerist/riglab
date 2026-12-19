import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
test("keyboard toggle removes arrows and reset restores all", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/labs/airflow"]}>
      <App />
    </MemoryRouter>,
  );
  await screen.findByText(/Conceptual airflow only/);
  for (const name of ["Front intake", "Top exhaust", "Rear exhaust"]) {
    const button = screen.getByRole("button", { name: name + " On" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    button.focus();
    await user.keyboard(" ");
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByLabelText(name + " arrow")).toBeNull();
  }
  expect(screen.getByText(/Blue.*intake/i)).toBeVisible();
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.getAllByLabelText(/ arrow$/)).toHaveLength(3);
  expect(screen.queryByText(/°C|FPS/)).toBeNull();
});
