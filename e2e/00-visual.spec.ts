import { expect, test } from "@playwright/test";
import { stateFile } from "./helpers";

// Pembanding per piksel terhadap aplikasi sebelum migrasi. Baseline dibuat di kode lama:
//   npx playwright test 00-visual --update-snapshots
// Daftar dan detail transaksi tidak ikut: di kode lama halamannya kosong (bug).
const pages = {
  manager: [
    "/overview", "/profile",
    "/categories", "/categories/add", "/categories/edit/1",
    "/products", "/products/add", "/products/edit/1",
    "/warehouses", "/warehouses/add", "/warehouses/edit/1",
    "/users", "/users/add", "/users/edit/2", "/users/assign-roles",
    "/roles", "/roles/add", "/roles/edit/1",
    "/merchants", "/merchants/add", "/merchants/edit/1",
    "/merchant-products/1", "/merchant-products/1/assign", "/merchant-products/1/edit-assign/1",
    "/warehouse-products/1", "/warehouse-products/1/assign", "/warehouse-products/1/edit-assign/1",
  ],
  keeper: ["/overview-merchant", "/my-merchant", "/transactions/add"],
  guest: ["/login", "/unauthorized"],
} as const;

for (const [role, urls] of Object.entries(pages)) {
  test.describe(role, () => {
    if (role !== "guest") test.use({ storageState: stateFile(role as "manager" | "keeper") });
    for (const url of urls) {
      test(`tampilan ${url}`, async ({ page }) => {
        await page.goto(url);
        await page.waitForLoadState("networkidle");
        await page.evaluate(() => document.fonts.ready);
        await expect(page).toHaveScreenshot(`${url.slice(1).replaceAll("/", "-")}.png`, { fullPage: true });
      });
    }
  });
}
