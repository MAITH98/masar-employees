// Reads the current session from the server. No tokens in localStorage.
// Route guards built on this only improve the experience; real authorisation
// must be enforced by the backend on every request.
import { mockGetSession } from "@/lib/api/mock-server";

export function getSession() {
  return mockGetSession();
}
