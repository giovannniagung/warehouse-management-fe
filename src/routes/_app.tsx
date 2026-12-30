import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AuthProvider } from "../providers/AuthProvider";

const queryClient = new QueryClient();

// Layout tanpa path: tidak ikut di-prerender, jadi kode di bawahnya aman memakai window.
export const Route = createFileRoute("/_app")({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </QueryClientProvider>
  ),
});
