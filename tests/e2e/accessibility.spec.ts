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
