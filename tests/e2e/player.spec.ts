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
