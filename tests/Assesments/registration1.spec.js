import { test, expect } from "@playwright/test";

test("student registration", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");
  await page.getByPlaceholder("First Name", { exact: true }).fill("Saurabh");
  await expect(page.getByPlaceholder("First Name")).toHaveValue("Saurabh");
  await page.getByPlaceholder("Last Name", { exact: true }).fill("Mishra");
  await page.locator("input#userEmail").fill("testing@gmail.com");
  await page.locator("input#gender-radio-1").click();
  await expect(page.locator("input#gender-radio-1")).toBeChecked();
  await page.locator("input#userNumber").fill("8928753342");
  await page.locator("input#subjectsInput").fill("ma");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.locator("input#subjectsInput").fill("ch");
  await page.keyboard.press("Enter");
  await page.locator("input#subjectsInput").fill("ph");
  await page.keyboard.press("Enter");
  await page.locator('//input[@id="hobbies-checkbox-1"]').click();
  await page.locator('//input[@id="hobbies-checkbox-3"]').click();
  await expect(page.locator('//input[@id="hobbies-checkbox-3"]')).toBeChecked();
  await page.locator("textarea").fill("Lucknow,UttarPradesh");
  await expect(page.locator("textarea")).toHaveValue("Lucknow,UttarPradesh");
  await page.locator("input#react-select-3-input").click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.locator("input#react-select-4-input").click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator(".modal-content")).toBeVisible();
  await expect(page.locator("#example-modal-sizes-title-lg")).toHaveText(
    "Thanks for submitting the form",
  );
  await expect(page).toHaveScreenshot('output1.png');
});
