import { expect, test } from "@playwright/test";
import { attachPhoto, fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("manager") });

test("buat, edit, lalu assign produk ke merchant", async ({ page }) => {
  await page.goto("/merchants/add");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Merchant", phone: "081200000020", address: "Jalan Uji 20" });
  await page.locator('[name="keeper_id"]').selectOption({ label: "Keeper User" });
  await page.getByRole("button", { name: "Create Now" }).click();
  await expect(page).toHaveURL("/merchants");

  await row(page, "E2E Merchant", 'a[href*="/edit/"]').locator('a[href*="/edit/"]').click();
  await expect(page.locator('[name="name"]')).toHaveValue("E2E Merchant");
  await attachPhoto(page);
  await expect(page.locator('[name="address"]')).toHaveValue("Jalan Uji 20");
  await expect(page.locator('[name="phone"]')).toHaveValue("081200000020");
  await fillNamed(page, { name: "E2E Merchant Baru" });
  await page.locator('[name="keeper_id"]').selectOption({ label: "Keeper User" });
  await page.getByRole("button", { name: "Create Now" }).click();
  await expect(page).toHaveURL("/merchants");

  await row(page, "E2E Merchant Baru", 'a[href*="/merchant-products/"]').locator('a[href*="/merchant-products/"]').click();
  await page.locator('a[href$="/assign"]').click();
  await page.locator('[name="warehouse_id"]').selectOption({ label: "E2E Base Warehouse" });
  await page.locator('[name="product_id"]').selectOption({ label: "E2E Base Product" });
  await fillNamed(page, { stock: "5" });
  await page.getByRole("button", { name: "Save data" }).click();
  await expect(page).toHaveURL(/\/merchant-products\/\d+$/);
  await expect(page.getByText("5 Stock")).toBeVisible();
});
