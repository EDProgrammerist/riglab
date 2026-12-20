import { expect, test } from "@playwright/test";
import { lessons } from "../../src/content";

test.use({ hasTouch: true, isMobile: true });
for (const [width, height] of [
  [360, 800],
  [768, 1024],
  [1024, 768],
]) {
  test.describe(`touch at ${width}px`, () => {
    test.use({ viewport: { width, height } });
    test("lesson controls stay reachable and diagrams zoom and fit", async ({
      page,
    }) => {
      for (const lesson of lessons) {
        await page.goto("/learn/" + lesson.id);
        await expect(page.getByRole("img")).toBeVisible();
        const next = page.getByRole("button", { name: /^Next/ });
        await expect(next).toBeInViewport({ ratio: 0.95 });
        const small = await page
          .locator(
            ".transport button,.caption button,.steps button,.actions button",
          )
          .evaluateAll((buttons) =>
            buttons
              .filter(
                (el) =>
                  el.getBoundingClientRect().width < 44 ||
                  el.getBoundingClientRect().height < 44,
              )
              .map((el) => el.ariaLabel || el.textContent),
          );
        expect(small).toEqual([]);
        await next.tap();
        await expect(
          page.getByRole("img", { name: lesson.steps[1].title }),
        ).toBeVisible();
        const viewport = page.getByRole("group", { name: "Diagram viewport" });
        await page.getByRole("button", { name: "Zoom in" }).tap();
        expect(
          await viewport.evaluate((el) => el.scrollWidth > el.clientWidth),
        ).toBe(true);
        await page.getByRole("button", { name: "Fit diagram" }).tap();
        await expect(viewport).toHaveAttribute("data-zoom", "false");
      }
    });
    test("lab zoom preserves fan and part selections", async ({ page }) => {
      for (const lab of ["airflow", "compatibility"]) {
        await page.goto("/labs/" + lab);
        await expect(page.getByRole("img")).toBeVisible();
        const zoom = page.getByRole("button", { name: "Zoom in" });
        await expect(zoom).toBeVisible();
        await zoom.tap();
        if (lab === "airflow")
          await page.getByRole("button", { name: /Front intake/ }).tap();
        else await page.getByLabel("Motherboard").selectOption("Board-A");
        await page.getByRole("button", { name: "Fit diagram" }).tap();
        if (lab === "airflow")
          await expect(
            page.getByRole("button", { name: /Front intake/ }),
          ).toHaveAttribute("aria-pressed", "false");
        else
          await expect(page.getByLabel("Motherboard")).toHaveValue("Board-A");
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
    });
  });
}
