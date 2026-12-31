import { test, expect } from "@playwright/test";

const pages = [
  { path: "/", title: /Mukesh/i },
  { path: "/about", title: /About/i },
  { path: "/education", title: /Education/i },
  { path: "/skills", title: /Skills/i },
  { path: "/projects", title: /Projects/i },
  { path: "/experience", title: /Experience/i },
  { path: "/certifications", title: /Certifications/i },
  { path: "/achievements", title: /Achievements/i },
  { path: "/resume", title: /Resume/i },
  { path: "/contact", title: /Contact/i }
];

for (const pageInfo of pages) {
  test(`Page loads: ${pageInfo.path}`, async ({ page }) => {
    await page.goto(pageInfo.path);
    await expect(page).toHaveTitle(pageInfo.title);
    await expect(page.locator("body")).toBeVisible();
  });
}

test("Website has main content", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toBeVisible();
});

test("Unknown page displays 404", async ({ page }) => {
  await page.goto("/unknown-test-page");
  await expect(page.getByText(/404|not found/i).first()).toBeVisible();
});

test("Sitemap is available", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
});

test("Robots file is available", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.ok()).toBeTruthy();
});
