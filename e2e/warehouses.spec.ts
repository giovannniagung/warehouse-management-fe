import { expect, test } from "@playwright/test";
import { attachPhoto, fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("manager") });

test("buat, edit, lalu assign produk ke gudang", async ({ page }) => {
  await page.goto("/warehouses/add");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Gudang", phone: "081200000010", address: "Jalan Uji 10" });
  await page.getByRole("button", { name: "Save Warehouse" }).click();
  await expect(page).toHaveURL("/warehouses");

  await row(page, "E2E Gudang", 'a[href*="/edit/"]').locator('a[href*="/edit/"]').click();
  await expect(page.locator('[name="name"]')).toHaveValue("E2E Gudang");
  await attachPhoto(page);
  // Response show() tidak memuat kolom ini, jadi form edit kosong (bug lama).
  await fillNamed(page, { name: "E2E Gudang Baru", address: "Jalan Uji 10" });
  await page.getByRole("button", { name: "Update Warehouse" }).click();
  await expect(page).toHaveURL("/warehouses");

  await row(page, "E2E Gudang Baru", 'a[href*="/warehouse-products/"]').locator('a[href*="/warehouse-products/"]').click();
  await page.locator('a[href$="/assign"]').click();
  await page.locator('[name="product_id"]').selectOption({ label: "E2E Base Product" });
  await fillNamed(page, { stock: "7" });
  await page.getByRole("button", { name: "Save data" }).click();
  await expect(page).toHaveURL(/\/warehouse-products\/\d+$/);
  await expect(page.getByText("7 Stock")).toBeVisible();

  await page.locator('a[href*="/edit-assign/"]').click();
  await expect(page.locator('[name="stock"]')).toHaveValue("7");
  await fillNamed(page, { stock: "9" });
  await page.getByRole("button", { name: "Save Changes" }).click();
  await expect(page).toHaveURL(/\/warehouse-products\/\d+$/);
  await expect(page.getByText("9 Stock")).toBeVisible();
});
