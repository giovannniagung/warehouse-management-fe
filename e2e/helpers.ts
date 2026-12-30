import { expect, type Page } from "@playwright/test";
import path from "node:path";

export const PHOTO = path.join(import.meta.dirname, "fixtures/pixel.png");
export const PASSWORD = "password123";
export type Role = "manager" | "keeper";
export const HOME: Record<Role, string> = { manager: "/overview", keeper: "/overview-merchant" };
export const stateFile = (role: Role) => path.join(import.meta.dirname, `.auth/${role}.json`);

export async function login(page: Page, role: Role, password = PASSWORD) {
  await page.goto("/login");
  await page.locator('input[type="email"]').fill(`${role}@example.com`);
  await page.locator('input[type="password"]').fill(password);
  await page.getByRole("button", { name: "Sign In" }).click();
}

export async function loginOk(page: Page, role: Role) {
  await login(page, role);
  await expect(page).toHaveURL(HOME[role]);
}

/** Baris daftar terdalam yang memuat teks dan elemen pembeda. */
export function row(page: Page, text: string, has: string) {
  return page
    .locator("tr, li, article, div")
    .filter({ has: page.getByText(text, { exact: true }) })
    .filter({ has: page.locator(has) })
    .last();
}

export async function fillNamed(page: Page, values: Record<string, string>) {
  for (const [name, value] of Object.entries(values)) {
    await page.locator(`[name="${name}"]`).fill(value);
  }
}

export const attachPhoto = (page: Page) => page.locator('input[type="file"]').setInputFiles(PHOTO);
