import { test, expect } from "@playwright/test";

test("vinoth complete form", async ({ page }) => {
  await page.goto("https://vinothqaacademy.com/demo-site/");

  await page.locator('input[name="vfb-5"]').fill("Saurabh");
  await expect(page.locator('input[name="vfb-5"]')).toHaveValue("Saurabh");

  await page.locator('input[name="vfb-7"]').fill("Mishra");

  await page.locator('input[value="Male"]').click();
  await expect(page.locator('input[value="Male"]')).toBeChecked();

  await page.locator('input[value="Selenium WebDriver"]').click();
  await page.locator('input[value="Java"]').click();
  await expect(page.locator('input[value="Java"]')).toBeChecked();

  await page.locator('input[name="vfb-13[address]"]').fill("Aliganj");
  await page.locator('input[name="vfb-13[address-2]"]').fill("Near Park");
  await page.locator('input[name="vfb-13[city]"]').fill("Lucknow");
  await page.locator('input[name="vfb-13[state]"]').fill("Uttar Pradesh");
  await page.locator('input[name="vfb-13[zip]"]').fill("226001");

  await page.locator('select[name="vfb-13[country]"]').selectOption("India");

  await page.locator('input[name="vfb-14"]').fill("testing@gmail.com");
  await expect(page.locator('input[name="vfb-14"]')).toHaveAttribute(
    "type",
    "email",
  );

  await page.locator('span[class="select2-selection__arrow"]').nth(1).click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await page.locator('span[class="select2-selection__arrow"]').nth(2).click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await page.locator("input#vfb-19").fill("8928753342");

  await page.locator('textarea[name="vfb-23"]').fill("Testing demo form");

  await page.locator('input[name="vfb-3"]').fill("33");

  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.locator("body")).toBeVisible();

  await expect(page).toHaveScreenshot("output2.png");
});
