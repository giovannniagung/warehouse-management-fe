import { expect, Page, test } from "@playwright/test";
import { stateFile } from "./helpers";

// Berjalan sesudah transactions.spec.ts, jadi daftar dan detail transaksi sudah berisi.
const pages = {
  manager: [
    "/overview", "/profile", "/categories", "/categories/add", "/products", "/products/add", "/products/edit/1",
    "/warehouses", "/warehouses/add", "/users", "/users/add", "/users/assign-roles", "/roles", "/roles/add",
    "/merchants", "/merchants/add", "/merchant-products/1", "/merchant-products/1/assign",
    "/warehouse-products/1", "/warehouse-products/1/assign",
  ],
  keeper: ["/overview-merchant", "/my-merchant", "/transactions", "/transactions/add", "/transactions/details/1"],
  guest: ["/login", "/unauthorized"],
} as const;

/** Elemen yang keluar dari layar, termasuk yang tersembunyi oleh overflow induknya. */
function offscreen(page: Page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll<HTMLElement>("#root *")]
      .filter((el) => {
        const box = el.getBoundingClientRect();
        if (!box.width || !box.height || el.closest("aside")) return false;
        return box.right > width + 1 || box.left < -1;
      })
      .slice(0, 5)
      .map((el) => `${el.tagName}.${el.className} ${Math.round(el.getBoundingClientRect().right)}`);
  });
}

for (const width of [375, 768, 1024]) {
  for (const [role, urls] of Object.entries(pages)) {
    test.describe(`${role} ${width}px`, () => {
      test.use({ viewport: { width, height: 812 } });
      if (role !== "guest") test.use({ storageState: stateFile(role as "manager" | "keeper") });
      for (const url of urls) {
        test(`${url} muat di ${width}px`, async ({ page }) => {
          await page.goto(url);
          await page.waitForLoadState("networkidle");
          await page.screenshot({ path: `test-results/lihat/${width}${url.replaceAll("/", "-")}.png`, fullPage: true });
          expect(await offscreen(page)).toEqual([]);
        });
      }
    });
  }
}

test.describe("menu ponsel", () => {
  test.use({ viewport: { width: 375, height: 812 }, storageState: stateFile("manager") });

  test("sidebar tersembunyi sampai Menu diketuk, lalu bisa berpindah halaman", async ({ page }) => {
    await page.goto("/overview");
    const link = page.getByRole("link", { name: /Products/ });
    await expect(link).toBeHidden();
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(link).toBeVisible();
    await page.waitForTimeout(500); // tunggu animasi laci selesai sebelum difoto
    await page.screenshot({ path: "test-results/lihat/375-menu.png" });
    await link.click();
    await expect(page).toHaveURL("/products");
  });

  test("menu bisa ditutup", async ({ page }) => {
    await page.goto("/overview");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("link", { name: /Products/ })).toBeHidden();
  });
});

// Jendela di atas halaman juga harus muat.
for (const [role, url, trigger, name] of [
  ["manager", "/products", "Details", "produk"],
  ["keeper", "/transactions/add", "Assign Product", "assign"],
] as const) {
  test.describe(`modal ${name}`, () => {
    test.use({ viewport: { width: 375, height: 812 }, storageState: stateFile(role) });
    test(`modal ${name} muat di 375px`, async ({ page }) => {
      await page.goto(url);
      if (name === "assign") {
        await page.locator('[name="name"]').fill("E2E Ponsel");
        await page.locator('[name="phone"]').fill("081200000041");
        await page.getByRole("button", { name: "Continue" }).click();
      }
      await page.getByRole("button", { name: trigger }).first().click();
      await page.waitForLoadState("networkidle");
      await page.screenshot({ path: `test-results/lihat/375-modal-${name}.png` });
      expect(await offscreen(page)).toEqual([]);
    });
  });
}

test.describe("susunan dalam baris", () => {
  test.use({ viewport: { width: 375, height: 812 }, storageState: stateFile("manager") });

  test("ikon tetap di samping teks dan label di atas textarea", async ({ page }) => {
    await page.goto("/products/add");
    const item = page.locator("li", { hasText: "Use Clear and High-Quality" });
    const icon = (await item.locator("img").boundingBox())!;
    const text = (await item.locator("p").boundingBox())!;
    expect(text.x).toBeGreaterThan(icon.x + icon.width);

    const label = (await page.getByText("Product About").boundingBox())!;
    const area = (await page.locator("textarea").boundingBox())!;
    expect(label.y).toBeLessThan(area.y);
  });
});

test.describe("indikator langkah", () => {
  test.use({ viewport: { width: 375, height: 812 }, storageState: stateFile("keeper") });

  test("tiga langkah sebaris", async ({ page }) => {
    await page.goto("/transactions/add");
    const tops = [];
    for (const n of [1, 2, 3]) tops.push((await page.getByText(`Step ${n}`, { exact: true }).boundingBox())!.y);
    expect(new Set(tops).size).toBe(1);
  });
});
