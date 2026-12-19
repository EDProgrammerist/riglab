import { test, expect, type Page } from "@playwright/test";
async function complete(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Review the build" }).click();
  await page
    .getByRole("button", { name: "Mark complete" })
    .click({ timeout: 2000 });
  await expect(
    page.getByRole("button", { name: "Progress 1/8" }),
  ).toBeVisible();
}
test("completed_survives_reload and reset_requires_confirmation", async ({
  page,
}) => {
  await complete(page);
  await page.reload();
  await page.getByRole("button", { name: "Progress 1/8" }).click();
  await page.getByRole("button", { name: "Reset progress" }).click();
  await page.getByRole("button", { name: "Cancel" }).click();
  await page.getByRole("button", { name: "Progress 1/8" }).click();
  await page.getByRole("button", { name: "Reset progress" }).click();
  await page.getByRole("button", { name: "Confirm reset" }).click();
  await expect(
    page.getByRole("button", { name: "Progress 0/8" }),
  ).toBeVisible();
});
test("theme_system_follows_os_and_explicit_overrides", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark", {
    timeout: 2000,
  });
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Theme").selectOption("dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
test("disabled storage retains progress in session", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked");
      },
    }),
  );
  await complete(page);
  await expect(page.getByText(/session only/i)).toBeVisible();
});
