import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
test("change, clear and reset fictional components", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/labs/compatibility"]}>
      <App />
    </MemoryRouter>,
  );
  const cpu = await screen.findByLabelText("CPU");
  const board = screen.getByLabelText("Motherboard");
  await user.selectOptions(cpu, "CPU-A");
  await user.selectOptions(board, "Board-A");
  await user.selectOptions(screen.getByLabelText("Memory"), "Memory-5");
  expect(screen.getByRole("status")).toHaveTextContent(
    "Both modeled checks pass",
  );
  await user.selectOptions(cpu, "CPU-B");
  expect(screen.getByRole("status")).toHaveTextContent("Mismatch");
  await user.selectOptions(board, "Board-U");
  expect(screen.getAllByText("Unknown", { selector: "span" })).toHaveLength(2);
  await user.selectOptions(board, "");
  expect(
    screen.getAllByText("Not selected", { selector: "span" }),
  ).toHaveLength(2);
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(cpu).toHaveValue("");
});
