/** Adapter di atas TanStack Router supaya komponen lama cukup mengganti baris import. */
import { Link as RouterLink, useParams as useRouterParams, useRouter, useRouterState } from "@tanstack/react-router";
import { AnchorHTMLAttributes, useCallback, useMemo } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, ...props }: LinkProps) {
  // activeProps kosong: TanStack menambahkan class "active" sendiri, tampilan lama tidak memakainya.
  return <RouterLink {...(props as object)} to={to as "/"} activeProps={{}} />;
}

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to: string, options?: { replace?: boolean; state?: unknown }) => {
      void router.navigate({ to: to as "/", replace: options?.replace, state: { payload: options?.state } as never });
    },
    [router],
  );
}

export function useLocation() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const state = useRouterState({ select: (s) => (s.location.state as { payload?: unknown }).payload });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return useMemo(() => ({ pathname, state: (state ?? null) as any }), [pathname, state]);
}

export function useParams<T extends Record<string, string | undefined>>(): Partial<T> {
  // Tanpa route tertentu, tipe TanStack tidak bisa dipakai di sini.
  return (useRouterParams as (o: { strict: false }) => unknown)({ strict: false }) as Partial<T>;
}
