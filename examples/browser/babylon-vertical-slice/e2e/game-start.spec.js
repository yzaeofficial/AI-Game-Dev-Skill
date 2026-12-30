import { test, expect } from "@playwright/test";

test("keeps the first page lightweight and starts the 3D game on demand", async ({ page }, testInfo) => {
  const pageErrors = [];
  const consoleErrors = [];
  const wasmResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    if (response.url().includes("HavokPhysics") && response.url().endsWith(".wasm")) {
      wasmResponses.push({ status: response.status(), contentType: response.headers()["content-type"] });
    }
  });
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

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
  await expect(page).toHaveURL(/\/game\.html$/);
  const objective = page.locator("#objective");
  const errorPanel = page.locator("#error");
  await expect.poll(async () =>
    (await objective.isVisible()) || (await errorPanel.isVisible()) || pageErrors.length > 0,
    { timeout: 30_000 }
  ).toBe(true);

  if ((await errorPanel.isVisible()) || pageErrors.length > 0) {
    throw new Error([
      await errorPanel.textContent(),
      ...pageErrors,
      ...consoleErrors
    ].filter(Boolean).join("\n"));
  }

  await expect(objective).toBeVisible();
  await expect(page.locator("#jump")).toBeVisible();
  await expect(page.locator("#counter")).toHaveText("0 / 3");
  const canvas = page.locator("#game-canvas");
  await expect.poll(async () =>
    Number(await canvas.getAttribute("data-rendered-frames") || 0)
  ).toBeGreaterThan(0);

  const initialX = Number(await canvas.getAttribute("data-player-x"));
  if (testInfo.project.name === "chromium-mobile-emulation") {
    // Portrait emulation should start with the wider framing, while leaving manual zoom available.
    await expect.poll(async () => Number(await canvas.getAttribute("data-camera-radius"))).toBeGreaterThan(16);
    const joystick = page.locator("#joystick");
    const bounds = await joystick.boundingBox();
    if (!bounds) throw new Error("Movement joystick has no visible bounds.");
    const centerX = bounds.x + bounds.width / 2;
    const centerY = bounds.y + bounds.height / 2;
    await page.mouse.move(centerX, centerY);
    await page.mouse.down();
    await page.mouse.move(centerX + 32, centerY, { steps: 5 });
    await page.waitForTimeout(450);
    await page.mouse.up();
  } else {
    await page.keyboard.down("d");
    await page.waitForTimeout(450);
    await page.keyboard.up("d");
  }
  await expect.poll(async () =>
    Math.abs(Number(await canvas.getAttribute("data-player-x")) - initialX)
  ).toBeGreaterThan(0.15);

  const webglReady = await page.locator("#game-canvas").evaluate(canvas => {
    const gl = canvas.getContext("webgl2");
    return Boolean(gl && !gl.isContextLost());
  });
  expect(webglReady).toBe(true);
  expect(wasmResponses).toEqual([{ status: 200, contentType: "application/wasm" }]);
  expect(pageErrors).toEqual([]);
  await page.screenshot({
    path: testInfo.outputPath("gameplay-screenshot.png"),
    fullPage: false
  });
});
