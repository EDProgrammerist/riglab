import { test, expect } from "@playwright/test";
for (const width of [360, 1440]) {
  test("compatibility checks at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/labs/compatibility");
    await page.getByRole("combobox", { name: "CPU" }).selectOption("CPU-A");
    await page
      .getByRole("combobox", { name: "Memory" })
      .selectOption("Memory-5");
    const board = page.getByLabel("Motherboard");
    await board.selectOption("Board-A");
    await expect(page.getByRole("status")).toHaveText(
      "Both modeled checks pass",
    );
    await board.selectOption("Board-B");
    await expect(page.getByRole("status")).toHaveText("Mismatch found");
    await board.selectOption("Board-U");
    await expect(page.getByText(/lacks this specification/)).toHaveCount(2);
    await board.selectOption("");
    await expect(page.getByRole("status")).toHaveText(
      "Insufficient information",
    );
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(page.getByRole("combobox", { name: "CPU" })).toHaveValue("");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}
