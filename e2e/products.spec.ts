import { expect, test } from "@playwright/test";
import { attachPhoto, fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("manager") });

test("buat dan edit produk", async ({ page }) => {
  await page.goto("/products/add");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Produk", price: "2500", about: "Deskripsi produk uji" });
  await page.locator('[name="category_id"]').selectOption({ label: "E2E Base Category" });
  await page.locator('[name="is_popular"]').selectOption("true");
  await page.getByRole("button", { name: "Create Now" }).click();
  await expect(page).toHaveURL("/products");

  await row(page, "E2E Produk", 'a[href*="/edit/"]').locator('a[href*="/edit/"]').click();
  await expect(page.locator('[name="name"]')).toHaveValue("E2E Produk");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Produk Baru" });
  await page.getByRole("button", { name: "Save Now" }).click();
  await expect(page).toHaveURL("/products");
  await expect(page.getByText("E2E Produk Baru", { exact: true })).toBeVisible();
});
