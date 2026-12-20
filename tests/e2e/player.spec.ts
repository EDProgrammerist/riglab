import { test, expect } from "@playwright/test";
import { lessons } from "../../src/content";

for (const lesson of lessons) {
  test(`${lesson.id} starts immediately and resumes the paused frame`, async ({
    page,
  }) => {
    await page.clock.install();
    await page.goto("/learn/" + lesson.id);
    const diagram = page.getByRole("img");
    await expect(diagram).toBeVisible();
    // Settle the preview before testing a fresh Play.
    await diagram.evaluate((svg) => {
      for (const animation of svg.getAnimations({ subtree: true }))
        animation.finish();
    });
    const play = page.getByRole("button", { name: "Play", exact: true });
    const pause = page.getByRole("button", { name: "Pause", exact: true });
    await play.click();
    const animations = await diagram.evaluateHandle((svg) =>
      svg
        .getAnimations({ subtree: true })
        .filter((a) => a.playState === "running"),
    );
    const frames = () =>
      animations.evaluate(async (items) => {
        await Promise.all(items.map((a) => a.ready));
        return items.map((a) => ({
          state: a.playState,
          time: Number(a.currentTime),
        }));
      });
    expect((await frames()).length).toBeGreaterThan(0);
    await page.clock.fastForward(3000);
    await pause.click();
    await expect
      .poll(async () =>
        (await frames()).some(
          (frame) => frame.state === "paused" && frame.time > 0,
        ),
      )
      .toBe(true);
    const frozen = await frames();
    expect(
      frozen.every(
        (frame) => frame.state === "paused" || frame.state === "finished",
      ),
    ).toBe(true);
    const duration = lesson.steps[0].durationMs;
    await page.clock.fastForward(duration);
    await expect(diagram).toHaveAccessibleName(lesson.steps[0].title);
    expect(await frames()).toEqual(frozen);
    await play.click();
    await expect
      .poll(async () =>
        (await frames()).some(
          (frame, i) =>
            frame.state === "running" && frame.time > frozen[i]?.time,
        ),
      )
      .toBe(true);
    await page.clock.fastForward(duration - 3000);
    await expect(diagram).toHaveAccessibleName(lesson.steps[1].title);
  });
}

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

test("keyboard pans enlarged diagrams without seeking", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto("/learn/cpu-basics");
  await page.getByRole("button", { name: "Curriculum" }).click();
  await expect(
    page.getByRole("link", { name: "Learn", exact: true }),
  ).toHaveAttribute("aria-current", "page", { timeout: 1000 });
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Zoom in" }).click();
  const viewport = page.getByRole("group", { name: "Diagram viewport" });
  const start = await viewport.evaluate((el) => el.scrollLeft);
  await viewport.press("ArrowRight");
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollLeft), { timeout: 1500 })
    .toBeGreaterThan(start);
  await expect(page.getByRole("button", { name: "Previous" })).toBeDisabled();
});

test("zoom centers the selected motherboard part and fit restores the overview", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/learn/motherboard");
  const stage = page.getByRole("group", { name: "Diagram viewport" });
  const scroll = () => stage.evaluate((el) => el.scrollLeft);
  const steps = page.locator(".steps button");
  await steps.nth(2).click();
  await page.getByRole("button", { name: "Zoom in" }).click();
  const memory = await scroll();
  expect(memory).toBeGreaterThan(200);
  await steps.nth(1).click();
  expect(await scroll()).toBeLessThan(memory - 40);
  await page.getByRole("button", { name: "Fit diagram" }).click();
  expect(await scroll()).toBe(0);
});

test("the board moves between components and settles on the latest selection", async ({
  page,
}) => {
  await page.goto("/learn/motherboard");
  const diagram = page.getByRole("img");
  await expect(diagram).toBeVisible();
  const boardX = () =>
    diagram.evaluate(
      (svg) => svg.querySelector("rect")?.getBoundingClientRect().x ?? 0,
    );
  const steps = page.locator(".steps button");
  const origin = await boardX();
  await steps.nth(1).click();
  await expect.poll(boardX).toBeGreaterThan(origin + 15);
  await steps.nth(2).click();
  await steps.last().click();
  await expect
    .poll(async () => Math.abs((await boardX()) - origin))
    .toBeLessThan(1);
  await expect(steps.last()).toHaveAttribute("aria-current", "step");
});
