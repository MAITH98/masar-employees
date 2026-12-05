// Sends signed-in users away from the auth pages. UX only; the backend enforces access.
import { redirect } from "react-router";
import { getSession } from "@/lib/auth";

export async function requireGuest() {
  if (await getSession()) throw redirect("/");
  return null;
}
