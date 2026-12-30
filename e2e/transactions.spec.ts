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

  await page.getByRole("link", { name: /View Details/i }).click();
  await expect(page.getByText("Product Purchased")).toBeVisible();
  await expect(page).toHaveURL(/\/transactions\/details\/\d+$/);

});

test("transaksi tampil di daftar dan detail", async ({ page }) => {
  await page.goto("/transactions");
  await expect(page.getByText("E2E Pembeli").first()).toBeVisible();
  await page.getByRole("button", { name: /Product Assigned/ }).first().click();
  await expect(page.getByText("E2E Base Product").first()).toBeVisible();
  await page.screenshot({ path: "test-results/lihat/daftar.png", fullPage: true });

  // Daftar tidak punya tautan detail; tautannya ada di halaman sukses.
  await page.goto("/transactions/details/1");
  await expect(page.getByText("E2E Base Product").first()).toBeVisible();
  await expect(page.getByText("Keeper User (You)")).toBeVisible();
  await page.screenshot({ path: "test-results/lihat/detail.png", fullPage: true });
});

test("profil merchant keeper menampilkan nama keeper", async ({ page }) => {
  await page.goto("/my-merchant");
  await expect(page.getByText("(You)")).toBeVisible();
});
