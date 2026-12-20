import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const colorScheme of ["dark", "light"] as const) {
  test("keyboard, drawer and labs in " + colorScheme, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 820 });
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    const opener = page.getByRole("button", { name: "Curriculum" });
    await opener.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    for (const path of [
      "/learn/pc-anatomy",
      "/labs",
      "/labs/airflow",
      "/labs/compatibility",
    ]) {
      await page.goto(path);
      await page.getByRole("heading", { level: 1 }).waitFor();
      await page.addStyleTag({ content: "html{font-size:125%}" });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(360);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
  });
}

test("compare assembly positions and zoom independently on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await page.goto("/learn/assemble-pc");
  await page
    .getByRole("button", { name: "Plan board components", exact: true })
    .click();
  const image = page.getByRole("img", { name: "Plan board components" });
  await expect(image).toHaveAccessibleDescription(/above/);
  await page.getByRole("button", { name: "Seat parts" }).click();
  await expect(image).toHaveAccessibleDescription(/CPU is seated/);
  await page.getByRole("button", { name: "Zoom in" }).click();
  await page.getByRole("button", { name: "Fit diagram" }).click();
  await page.getByRole("button", { name: "Lift parts" }).press("Enter");
  await expect(image).toHaveAccessibleDescription(/above/);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
