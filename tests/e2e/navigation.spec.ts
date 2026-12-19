import { test, expect } from "@playwright/test";
test("mobile drawer returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Curriculum" });
  await opener.click({ timeout: 2000 });
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("keyboard search finds a lesson by concept", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("cache", { timeout: 2000 });
  await dialog.getByRole("link", { name: "How a CPU works" }).click();
  await expect(page).toHaveURL(/cpu-basics$/);
  await expect(dialog).toBeHidden();
});
test("notes and timeline share the first desktop screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 });
  await page.goto("/");
  const notes = page.getByRole("heading", { name: "Meet the system" });
  await expect(notes).toBeInViewport({ timeout: 2000 });
  await expect(
    page.getByRole("button", { name: "Review the build" }),
  ).toBeInViewport();
  const art = await page.getByRole("img").boundingBox();
  expect((await notes.boundingBox())?.x).toBeGreaterThan(
    (art?.x ?? 0) + (art?.width ?? 0),
  );
});
