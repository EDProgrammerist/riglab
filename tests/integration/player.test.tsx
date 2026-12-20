import { test, expect, vi, afterEach } from "vitest";
import { act, render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../../src/app/App";
import { lessons } from "../../src/content";
const button = (name: string) => screen.getByRole("button", { name });
function mount() {
  return render(
    <MemoryRouter initialEntries={["/learn/pc-anatomy"]}>
      <App />
    </MemoryRouter>,
  );
}
function start() {
  vi.useFakeTimers();
  const view = mount();
  fireEvent.click(button("Play"));
  return view;
}
const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });
const duration = lessons[0].steps[0].durationMs;
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
test("pause preserves the countdown and fractional step time", () => {
  start();
  const seconds = Math.ceil(duration / 1000);
  expect(screen.getByRole("timer")).toHaveTextContent(`Next in ${seconds}s`);
  advance(1250);
  expect(screen.getByRole("timer")).toHaveTextContent(
    `Next in ${seconds - 1}s`,
  );
  fireEvent.click(button("Pause"));
  advance(duration);
  expect(screen.getByRole("timer")).toHaveTextContent(`${seconds - 1}s`);
  fireEvent.click(button("Play"));
  advance(duration - 1251);
  expect(button("Meet the system")).toHaveAttribute("aria-current", "step");
  advance(1);
  expect(button("Find the board")).toHaveAttribute("aria-current", "step");
});
test("play_advances_once_per_duration", () => {
  start();
  advance(duration - 1);
  expect(button("Meet the system")).toHaveAttribute("aria-current", "step");
  advance(1);
  expect(button("Find the board")).toHaveAttribute("aria-current", "step");
});
test("pause_or_seek_cancels_old_timer", () => {
  start();
  fireEvent.click(button("Pause"));
  advance(duration);
  expect(button("Previous")).toBeDisabled();
  fireEvent.click(button("Play"));
  fireEvent.click(button("Share the work"));
  fireEvent.click(screen.getByRole("button", { name: /^Next/ }));
  advance(60000);
  expect(button("Keep data close")).toHaveAttribute("aria-current", "step");
});
test("hidden_document_pauses", () => {
  start();
  vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  fireEvent(document, new Event("visibilitychange"));
  advance(duration);
  expect(button("Play")).toBeEnabled();
  expect(button("Previous")).toBeDisabled();
});
test("route_change_cleans_timer_and_resets", () => {
  start();
  advance(duration);
  fireEvent.click(screen.getByRole("link", { name: "How a CPU works" }));
  advance(60000);
  expect(button("The CPU package")).toHaveAttribute("aria-current", "step");
  expect(button("Play")).toBeEnabled();
});
test("last_step_stops_without_marking_complete", () => {
  start();
  for (const step of lessons[0].steps) advance(step.durationMs);
  expect(button("Play")).toBeDisabled();
  expect(button("Next")).toBeDisabled();
  expect(screen.queryByText("1 of 8")).toBeNull();
});
test("unmount_cleans_timer", () => {
  const view = start();
  advance(0);
  expect(vi.getTimerCount()).toBe(1);
  view.unmount();
  expect(vi.getTimerCount()).toBe(0);
});
test("scoped shortcuts and native controls", async () => {
  const user = userEvent.setup();
  mount();
  const region = screen.getByRole("region", { name: "Lesson playback" });
  region.focus();
  await user.keyboard("{ArrowRight} ");
  expect(button("Pause")).toBeVisible();
  await user.keyboard("r");
  expect(button("Previous")).toBeDisabled();
  const input = document.createElement("input");
  region.append(input);
  input.focus();
  await user.keyboard(" r{ArrowRight}");
  expect(button("Previous")).toBeDisabled();
  expect(button("Play")).toBeEnabled();
  await user.click(button("Review the build"));
  expect(button("Next")).toBeDisabled();
  await user.click(button("Replay"));
  expect(button("Previous")).toBeDisabled();
});
