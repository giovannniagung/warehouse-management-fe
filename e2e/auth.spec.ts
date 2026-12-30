import { expect, test } from "@playwright/test";
import { login, loginOk, stateFile } from "./helpers";

test("manager masuk ke /overview", async ({ page }) => {
  await loginOk(page, "manager");
});

test("keeper masuk ke /overview-merchant", async ({ page }) => {
  await loginOk(page, "keeper");
});

test("password salah menampilkan pesan", async ({ page }) => {
  await login(page, "manager", "salah-sekali");
  await expect(page.getByText(/invalid|incorrect|credentials|failed|unauthorized/i)).toBeVisible();
  await expect(page).toHaveURL("/login");
});

test("tanpa login diarahkan ke /login", async ({ page }) => {
  await page.goto("/categories");
  await expect(page).toHaveURL("/login");
});

// Bug lama di backend: logout memakai cookie membalas 500, sesi tetap hidup.
test.fixme("logout kembali ke /login", async ({ page }) => {
  await loginOk(page, "manager");
  await page.getByRole("button", { name: /log ?out/i }).click();
  await expect(page).toHaveURL("/login");
  await page.goto("/categories");
  await expect(page).toHaveURL("/login");
});

test.describe("sebagai keeper", () => {
  test.use({ storageState: stateFile("keeper") });

  test("halaman manager ditolak", async ({ page }) => {
    await page.goto("/categories");
    await expect(page).toHaveURL("/unauthorized");
  });
});
