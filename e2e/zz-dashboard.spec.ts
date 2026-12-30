import { expect, test } from "@playwright/test";
import { stateFile } from "./helpers";

// Berjalan setelah transactions.spec.ts: satu transaksi senilai Rp 2.200.
for (const [role, url] of [["manager", "/overview"], ["keeper", "/overview-merchant"]] as const) {
  test.describe(role, () => {
    test.use({ storageState: stateFile(role) });
    // Bug lama: manager crash (bentuk response), keeper selalu Rp 0 (response berhalaman).
    test.fixme(`dashboard ${url} menampilkan pendapatan`, async ({ page }) => {
      await page.goto(url);
      await expect(page.getByText("Rp 2.200").first()).toBeVisible();
    });
  });
}
