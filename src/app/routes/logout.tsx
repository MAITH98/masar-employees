// Route "/logout": POST only; ends the session and returns home.
import { redirect } from "react-router";
import { logout } from "@/features/auth/api";

export async function action() {
  await logout();
  return redirect("/");
}

export function loader() {
  return redirect("/");
}

// Never shown: the loader and action always redirect.
export function Component() {
  return null;
}
