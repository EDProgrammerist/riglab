import { test, expect } from "@playwright/test";
import { lessons } from "../../src/content";
test("direct load, full playback, explicit completion and next lesson", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/learn/pc-anatomy");
  const completed = page.getByRole("progressbar", {
    name: "Lessons completed",
  });
  await page.getByRole("button", { name: "Play", exact: true }).click();
  for (const step of lessons[0].steps.slice(0, -1)) {
    await expect(page.getByRole("timer")).toHaveText(
      `Next in ${Math.ceil(step.durationMs / 1000)}s`,
    );
    await page.clock.fastForward(step.durationMs);
  }
  await expect(page.getByRole("timer")).toHaveCount(0);
  await expect(completed).toHaveAttribute("value", "0");
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Progress 0/8" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Mark complete" }).click();
  await expect(completed).toHaveAttribute("value", "1");
  await page.getByRole("link", { name: /Next lesson/ }).press("Enter");
  await expect(page).toHaveURL(/cpu-basics$/);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Progress 1/8" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Trace an instruction" }).click();
  await page.getByRole("link", { name: /Next lesson/ }).click();
  await expect(page).toHaveURL(/gpu-frame$/);
});
test("unknown paths return to the course", async ({ page }) => {
  for (const path of ["/learn/no-such-lesson", "/unknown"]) {
    await page.goto(path);
    await page.getByRole("link", { name: "Return to course" }).click();
    await expect(page).toHaveURL(/pc-anatomy$/);
  }
});
test("missing assets stay 404", async ({ request }) => {
  for (const path of ["/assets/missing.js", "/fonts/missing.woff2"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    expect(response.headers()["content-type"] ?? "").not.toContain("text/html");
  }
});
test("a failed diagram download offers reload", async ({ page }) => {
  await page.route("**/CpuBasicsScene-*.js", (route) => route.abort());
  await page.goto("/learn/cpu-basics");
  await expect(page.getByRole("button", { name: "Reload page" })).toBeVisible();
  await page.unrouteAll();
  await page.getByRole("button", { name: "Reload page" }).click();
  await expect(
    page.getByRole("img", { name: "The CPU package" }),
  ).toBeVisible();
});
for (const width of [360, 768, 1024, 1440]) {
  test("all lessons fit at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    await page.emulateMedia({
      reducedMotion: "reduce",
      colorScheme: width === 360 || width === 1024 ? "dark" : "light",
    });
    for (const lesson of lessons) {
      await page.goto("/learn/" + lesson.id);
      await expect(page.getByRole("img")).toBeVisible();
      for (const step of lesson.steps) {
        await page
          .getByRole("button", { name: step.title, exact: true })
          .click();
        const diagram = page.getByRole("img", { name: step.title });
        await expect(diagram).toBeVisible();
        const clipped = await diagram.evaluate((svg) => {
          const bounds = svg.getBoundingClientRect();
          return Array.from(svg.querySelectorAll("text"))
            .filter((label) => {
              const box = label.getBoundingClientRect();
              return (
                box.left < bounds.left ||
                box.right > bounds.right ||
                box.top < bounds.top ||
                box.bottom > bounds.bottom
              );
            })
            .map((label) => label.textContent);
        });
        expect(clipped, step.title).toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
    }
  });
}

test("navigation recovers from a failed diagram download", async ({ page }) => {
  await page.route("**/CpuBasicsScene-*.js", (route) => route.abort());
  await page.goto("/learn/cpu-basics");
  await expect(page.getByRole("button", { name: "Reload page" })).toBeVisible();
  await page.getByRole("link", { name: "Labs", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Hardware labs" }),
  ).toBeVisible({ timeout: 1500 });
});

test("instruction transfer animates once and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/learn/cpu-basics");
  const choose = () =>
    page
      .getByRole("button", { name: lessons[1].steps[1].title, exact: true })
      .click();
  const moving = () =>
    page
      .getByRole("img", { name: lessons[1].steps[1].title })
      .evaluate((svg) =>
        svg
          .getAnimations({ subtree: true })
          .some(
            (a) =>
              a.playState === "running" &&
              a.effect instanceof KeyframeEffect &&
              a.effect.getTiming().iterations === 1 &&
              a.effect
                .getKeyframes()
                .some((frame) => "offsetDistance" in frame),
          ),
      );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await choose();
  expect(await moving()).toBe(true);
  await expect.poll(moving).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await choose();
  expect(await moving()).toBe(false);
});
