// Route "/dashboard": signed out, the way in (log in / create account); signed
// in, the app shell with its pages in the outlet. UX only — the backend must
// enforce who sees what.
import { Outlet, useRouteLoaderData } from "react-router";
import { AccessView } from "@/features/landing/components/AccessView";
import { DashboardShell } from "@/features/dashboard/components/DashboardShell";
import type { loader as publicLoader } from "@/app/layouts/PublicLayout";

export function Component() {
  const user = useRouteLoaderData<typeof publicLoader>("public")?.user ?? null;
  if (!user) return <AccessView />;
  return (
    <DashboardShell user={user}>
      <Outlet />
    </DashboardShell>
  );
}
