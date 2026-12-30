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
