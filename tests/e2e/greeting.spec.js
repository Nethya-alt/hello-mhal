import { test, expect } from "@playwright/test";

test("a visitor can be greeted by name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading")).toHaveText("Hello, Mile High AI Labs!");
  await page.getByLabel("Your name").fill("Nethya");
  await page.getByRole("button", { name: "Say hello" }).click();
  await expect(page.getByRole("heading")).toHaveText("Hello, Nethya!");
});

test("typed HTML is shown as plain text", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Your name").fill("<b>Ravi</b>");
  await page.getByRole("button", { name: "Say hello" }).click();
  await expect(page.getByRole("heading")).toHaveText("Hello, <b>Ravi</b>!");
});
