import { test, expect } from "@playwright/test";

test("keeps the first page lightweight and starts the 3D game on demand", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page).toHaveTitle(/Fragments of the Grove/);
  await expect(page.getByRole("heading", { name: "Fragments of the Grove" })).toBeVisible();
  await expect(page.getByRole("button", { name: "START GAME" })).toBeVisible();
  await expect(page.locator("#game-ui")).toBeHidden();

  const initialScripts = await page.evaluate(() =>
    performance.getEntriesByType("resource")
      .map(entry => entry.name)
      .filter(name => /\/assets\/.*\.js(?:\?|$)/.test(name))
  );
  expect(initialScripts.some(url => /babylon-|game-/.test(url))).toBe(false);

  await page.getByRole("button", { name: "START GAME" }).click();
  await expect(page.locator("#game-ui")).toBeVisible({ timeout: 30_000 });
  await expect(page.locator("#counter")).toHaveText("0 / 3");

  const webglReady = await page.locator("#game-canvas").evaluate(canvas => {
    const gl = canvas.getContext("webgl2");
    return Boolean(gl && !gl.isContextLost());
  });
  expect(webglReady).toBe(true);
  expect(pageErrors).toEqual([]);
});
