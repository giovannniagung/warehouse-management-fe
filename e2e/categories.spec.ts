import { expect, test } from "@playwright/test";
import { attachPhoto, fillNamed, row, stateFile } from "./helpers";

test.use({ storageState: stateFile("manager") });

test("buat dan edit kategori", async ({ page }) => {
  await page.goto("/categories/add");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Kategori", tagline: "uji" });
  await page.getByRole("button", { name: "Save Category" }).click();
  await expect(page).toHaveURL("/categories");

  await row(page, "E2E Kategori", 'a[href*="/edit/"]').locator('a[href*="/edit/"]').click();
  await expect(page.locator('[name="name"]')).toHaveValue("E2E Kategori");
  await attachPhoto(page);
  await fillNamed(page, { name: "E2E Kategori Baru" });
  await page.getByRole("button", { name: "Save Category" }).click();
  await expect(page).toHaveURL("/categories");
  await expect(page.getByText("E2E Kategori Baru", { exact: true })).toBeVisible();
});
