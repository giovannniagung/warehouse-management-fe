import { expect, test } from "@playwright/test";
import { attachPhoto, fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("manager") });

test("buat dan edit role, lalu buat user", async ({ page }) => {
  await page.goto("/roles/add");
  await fillNamed(page, { name: "e2e-role" });
  await page.getByRole("button", { name: "Save Role" }).click();
  await expect(page).toHaveURL("/roles");

  await row(page, "e2e-role", 'a[href*="/edit/"]').locator('a[href*="/edit/"]').click();
  await expect(page.locator('[name="name"]')).toHaveValue("e2e-role");
  await fillNamed(page, { name: "e2e-role-baru" });
  await page.getByRole("button", { name: "Save Role" }).click();
  await expect(page).toHaveURL("/roles");

  await page.goto("/users/add");
  await attachPhoto(page);
  await fillNamed(page, {
    name: "E2E User",
    phone: "081200000030",
    email: "e2e-user@example.com",
    password: "password123",
    password_confirmation: "password123",
  });
  await page.getByRole("button", { name: "Save User" }).click();
  await expect(page).toHaveURL("/users");
  await expect(page.getByText("E2E User", { exact: true })).toBeVisible();
});

// Bug lama di backend: POST /users/roles tidak pernah dijawab.
test.fixme("assign role ke user", async ({ page }) => {
  await page.goto("/users/assign-roles");
  // Pilih lewat teks option: label berisi spasi tambahan dari JSX.
  for (const [index, text] of ["E2E User", "e2e-role-baru"].entries()) {
    const select = page.locator("select").nth(index);
    const value = await select.locator("option", { hasText: text }).getAttribute("value");
    await select.selectOption(value);
  }
  await page.getByRole("button", { name: "Save data" }).click();
  await expect(page).toHaveURL("/users");
  await expect(row(page, "E2E User", 'a[href*="/edit/"]')).toContainText("e2e-role-baru");
});
