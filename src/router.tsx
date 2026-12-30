import "./zodConfig";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  // Sama seperti aplikasi lama: halaman yang gagal render jadi kosong, galatnya tetap masuk console.
  return createRouter({ routeTree, defaultErrorComponent: () => null });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
