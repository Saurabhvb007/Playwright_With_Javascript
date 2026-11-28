import { test, expect } from "@playwright/test";

test("Handling IFrames and Drag-Drop elements in Playwright", async ({ page }) => {
  await page.goto("https://www.jqueryui.com/droppable/");

  const iframe = page.frameLocator('[class = "demo-frame"]');

  const draggable = iframe.locator("#draggable");

  const droppable = iframe.locator("#droppable");

  await draggable.dragTo(droppable);
})