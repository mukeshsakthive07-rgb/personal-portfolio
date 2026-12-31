import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Home page has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  await page.locator("main").waitFor();
  await page.waitForTimeout(950);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("Skip navigation link is available", async ({ page }) => {
  await page.goto("/");

  const skipLink = page.getByRole("link", {
    name: /skip to main content/i
  });

  await expect(skipLink).toHaveAttribute("href", "#main-content");
});
