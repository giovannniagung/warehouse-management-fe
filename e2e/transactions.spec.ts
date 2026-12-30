import { expect, test } from "@playwright/test";
import { fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("keeper") });

test("keeper membuat transaksi tiga langkah", async ({ page }) => {
  await page.goto("/transactions/add");
  await fillNamed(page, { name: "E2E Pembeli", phone: "081200000040" });
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByRole("button", { name: "Assign Product" }).click();
  const modal = page.locator('#Assign-Products-Modal, [role="dialog"]');
  // Tombol terakhir di baris produk adalah tambah jumlah: 1 -> 2.
  await modal.locator("div, li").filter({ has: page.getByText("E2E Base Product", { exact: true }) })
    .filter({ has: page.locator("button") }).last().locator("button").last().click();
  await modal.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByText("Rp 2.200")).toBeVisible();
  await page.getByRole("button", { name: "Save Transaction" }).click();

  await expect(page).toHaveURL("/transactions/success");
  for (const amount of ["Rp 2.000", "Rp 200", "Rp 2.200"]) {
    await expect(page.getByText(amount, { exact: true })).toBeVisible();
  }

});

// Bug lama: FE membaca `transaction_products`, API mengirim `products`; halaman kosong.
test.fixme("transaksi tampil di daftar dan detail", async ({ page }) => {
  await page.goto("/transactions");
  await expect(page.getByText("E2E Pembeli").first()).toBeVisible();
  await page.locator('a[href*="/transactions/details/"]').first().click();
  await expect(page.getByText("E2E Base Product").first()).toBeVisible();
});
