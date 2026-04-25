import { test, expect } from "@playwright/test";
import { log } from "console";
import excel from "exceljs";

test("Flipkart", async ({ page }) => {
  await page.goto("https://www.flipkart.com/");
  await page.waitForTimeout(4000);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/flipkart/);
  await page.locator(`//div[text()="Home"]`).click();
  await page
    .locator(
      `//div[text()="Bundle deals"]/../../../../descendant::div[@class="grid-formation grid-column-2"]`,
    )
    .first()
    .click();
  await page.locator(`//label`).first().click();

  await expect(page.locator("//label").first()).toBeVisible();
  await page.getByText("Price -- Low to High", { exact: true }).click();
  const [page1] = await Promise.all([
    page.context().waitForEvent("page"),
    page.locator('//a[@class="pIpigb"]').nth(4).click(),
  ]);
  const title = await page1
    .locator(`//h1[@class="v1zwn21l v1zwn26 _1psv1zeb9 _1psv1ze0"]`)
    .innerText();
  const price = await page1
    .locator(`//div[@class="v1zwn21l v1zwn20 _1psv1zeb9 _1psv1ze0"]`)
    .innerText();
  console.log(title);
  console.log(price);
  await page1.locator('//div[text()="Add to cart"]').click();
  expect(
    await page1.locator(`//h1[@class="v1zwn21l v1zwn26 _1psv1zeb9 _1psv1ze0"]`),
  ).toBeVisible();
  expect(title.length).toBeGreaterThan(4);
  expect(
    await page1.locator(
      `//div[@class="v1zwn21l v1zwn20 _1psv1zeb9 _1psv1ze0"]`,
    ),
  ).toBeVisible();

  let book = new excel.Workbook();
  await book.xlsx.readFile("D:/PlayWright/DDT/Demo.xlsx");
  let sheet = await book.getWorksheet("ProductDetail");
  if (!sheet) {
    sheet = await book.addWorksheet("ProductDetail");
  }
  sheet.getRow(2).getCell(1).value = title;
  sheet.getRow(2).getCell(2).value = price;

  await book.xlsx.writeFile("D:/PlayWright/DDT/Demo.xlsx");
});
