// Dashboard pages (signed in only). Section pages send signed-out visitors to
// log in; the index renders nothing when signed out (the parent shows the way in).
import { redirect, useRouteLoaderData } from "react-router";
import { ClearancePage } from "@/features/dashboard/components/ClearancePage";
import { DashboardHome } from "@/features/dashboard/components/DashboardHome";
import { EmployeesPage } from "@/features/dashboard/components/EmployeesPage";
import { FingerprintPage } from "@/features/dashboard/components/FingerprintPage";
import { NotFoundView } from "@/features/landing/components/NotFoundView";
import { getSession } from "@/lib/auth";
import type { loader as publicLoader } from "@/app/layouts/PublicLayout";

export async function requireUser() {
  if (!(await getSession())) throw redirect("/login");
  return null;
}

export function Home() {
  const user = useRouteLoaderData<typeof publicLoader>("public")?.user;
  return user ? <DashboardHome user={user} /> : null;
}

export const Employees = EmployeesPage;
export const Fingerprint = FingerprintPage;
export const Clearance = ClearancePage;

export function NotFound() {
  return <NotFoundView inApp />;
}
