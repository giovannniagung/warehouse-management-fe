import { expect, test } from "@playwright/test";
import { stateFile } from "./helpers";

// Berjalan setelah transactions.spec.ts: satu transaksi senilai Rp 2.200.
for (const [role, url] of [["manager", "/overview"], ["keeper", "/overview-merchant"]] as const) {
  test.describe(role, () => {
    test.use({ storageState: stateFile(role) });
    test(`dashboard ${url} menampilkan pendapatan`, async ({ page }) => {
      await page.goto(url);
      await expect(page.getByText("Rp 2.200").first()).toBeVisible();
      await page.screenshot({ path: `test-results/lihat/${role}.png`, fullPage: true });
    });
  });
}

// Angka kartu harus datang dari ringkasan server, bukan dari satu halaman daftar transaksi.
for (const [role, url] of [["manager", "/overview"], ["keeper", "/overview-merchant"]] as const) {
  test.describe(`${role} ringkasan`, () => {
    test.use({ storageState: stateFile(role) });
    test(`dashboard ${url} memakai total dari server`, async ({ page }) => {
      await page.route("**/api/dashboard-summary", (route) =>
        route.fulfill({
          json: { total_transactions: 41, total_revenue: 9900000, total_products_sold: 77 },
          headers: { "Access-Control-Allow-Origin": "http://localhost:5174", "Access-Control-Allow-Credentials": "true" },
        }),
      );
      await page.goto(url);
      for (const value of ["Rp 9.900.000", "41", "77"]) {
        await expect(page.getByText(value, { exact: true })).toBeVisible();
      }
    });
  });
}

