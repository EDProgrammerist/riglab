import { test, expect } from "@playwright/test";
test("lesson playback", async ({ page }) => {
  await page.goto("/");
  const region = page.getByRole("region", { name: "Lesson playback" });
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("heading", { name: "Find the board" }),
  ).toBeVisible();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Review the build" }).click();
  await expect(
    page.getByRole("button", { name: "Next", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Replay" }).click();
  await expect(
    page.getByRole("heading", { name: "Meet the system" }),
  ).toBeVisible();
});

test("keyboard pans enlarged diagrams without seeking", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto("/learn/cpu-basics");
  await page.getByRole("button", { name: "Curriculum" }).click();
  await expect(
    page.getByRole("link", { name: "Learn", exact: true }),
  ).toHaveAttribute("aria-current", "page", { timeout: 1000 });
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Zoom in" }).click();
  const viewport = page.getByRole("group", { name: "Diagram viewport" });
  await viewport.press("ArrowRight");
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollLeft), { timeout: 1500 })
    .toBeGreaterThan(0);
  await expect(page.getByRole("button", { name: "Previous" })).toBeDisabled();
});
