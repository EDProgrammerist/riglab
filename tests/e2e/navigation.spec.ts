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
