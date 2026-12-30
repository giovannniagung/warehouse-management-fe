import { chromium, request, type FullConfig } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { PASSWORD, PHOTO, loginOk, stateFile, type Role } from "./helpers";

const API = "http://localhost:8001/api/";

/** Data dasar lewat API: gudang berisi stok dan merchant milik keeper. */
async function seed() {
  const anon = await request.newContext({ baseURL: API, extraHTTPHeaders: { Accept: "application/json" } });
  const auth = await (await anon.post("token-login", { data: { email: "manager@example.com", password: PASSWORD } })).json();
  const token = auth.token ?? auth.data?.token;
  if (!token) throw new Error("token-login tidak mengembalikan token");

  const api = await request.newContext({
    baseURL: API,
    extraHTTPHeaders: { Accept: "application/json", Authorization: `Bearer ${token}` },
  });
  const file = { name: "pixel.png", mimeType: "image/png", buffer: await readFile(PHOTO) };
  const send = async (url: string, options: Parameters<typeof api.post>[1]) => {
    const response = await api.post(url, options);
    if (!response.ok()) throw new Error(`${url}: ${response.status()} ${await response.text()}`);
    const body = await response.json();
    return body.data ?? body;
  };

  const users = await (await api.get("users")).json();
  const keeper = (users.data ?? users).find((u: { email: string }) => u.email === "keeper@example.com");

  const category = await send("categories", { multipart: { name: "E2E Base Category", tagline: "base", photo: file } });
  const product = await send("products", {
    multipart: { name: "E2E Base Product", about: "Produk dasar untuk test", price: "1000", category_id: String(category.id), thumbnail: file },
  });
  const warehouse = await send("warehouses", {
    multipart: { name: "E2E Base Warehouse", address: "Jalan Gudang 1", phone: "081200000001", photo: file },
  });
  const merchant = await send("merchants", {
    multipart: { name: "E2E Base Merchant", address: "Jalan Toko 1", phone: "081200000002", keeper_id: String(keeper.id), photo: file },
  });
  await send(`warehouses/${warehouse.id}/products`, { data: { product_id: product.id, stock: 100 } });
  await send(`merchants/${merchant.id}/products`, { data: { product_id: product.id, warehouse_id: warehouse.id, stock: 20 } });

  await api.dispose();
  await anon.dispose();
}

export default async function globalSetup(_config: FullConfig) {
  await seed();
  const browser = await chromium.launch();
  for (const role of ["manager", "keeper"] as Role[]) {
    const page = await browser.newPage({ baseURL: "http://localhost:5174" });
    await loginOk(page, role);
    await page.context().storageState({ path: stateFile(role) });
    await page.close();
  }
  await browser.close();
}
