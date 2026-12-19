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

test("airflow keyboard controls with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/labs");
  await page.getByRole("link", { name: /Case airflow/ }).click();
  for (const name of ["Front intake", "Top exhaust", "Rear exhaust"]) {
    const button = page.getByRole("button", { name });
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  }
  await expect(
    page.getByRole("img", { name: "No fan paths enabled" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByRole("button", { pressed: true })).toHaveCount(3);
});

test("lab diagram leads on phones and sits beside controls on laptops", async ({
  page,
}) => {
  await page.goto("/labs/airflow");
  for (const width of [360, 1024]) {
    await page.setViewportSize({ width, height: 850 });
    const art = await page.getByRole("img").boundingBox();
    const toggle = await page
      .getByRole("button", { name: /Front intake/ })
      .boundingBox();
    if (!art || !toggle) throw Error("Lab content missing");
    if (width < 900) expect(art.y + art.height).toBeLessThan(toggle.y);
    else expect(art.x + art.width).toBeLessThan(toggle.x);
  }
});
