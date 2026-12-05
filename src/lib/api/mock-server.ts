// In-memory mock of the auth backend (300ms delay) until the real API exists.
//
// MOCK ONLY. The real backend must:
// - hash passwords and never return them;
// - issue the session as an HttpOnly + Secure + SameSite cookie. "Remember me"
//   decides the cookie lifetime (persistent ~30 days vs. browser-session only);
// - assign roles itself: a new account is never allowed to pick its own role;
// - rate-limit login and reset requests.
// Nothing here is written to localStorage/sessionStorage, so a page reload
// signs the mock user out.
import { devAdmin } from "@/config/env";
import type { SessionUser } from "@/types/user";

type MockUser = SessionUser & { password: string };

export class MockApiError extends Error {
  code: "invalid_credentials" | "email_taken";

  constructor(code: MockApiError["code"]) {
    super(code);
    this.code = code;
  }
}

// TEST DATA ONLY: a fake HR account for trying the login page locally. Like the
// dev admin, it exists only under `npm run dev`, so it never ships in a build.
const users: MockUser[] = import.meta.env.DEV
  ? [{ id: "u-1", fullName: "موظف تجريبي", email: "hr.test@masar.test", password: "Masar1234", role: "hr" }]
  : [];

// Dev-only admin account from .env (see src/config/env.ts).
if (devAdmin) users.push({ id: "u-admin", role: "admin", ...devAdmin });

let session: { user: SessionUser; persistent: boolean } | null = null;

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

const toSessionUser = ({ id, fullName, email, role }: MockUser): SessionUser => ({
  id,
  fullName,
  email,
  role,
});

export async function mockLogin(email: string, password: string, remember: boolean) {
  await delay();
  const user = users.find((u) => u.email === email.toLowerCase() && u.password === password);
  if (!user) throw new MockApiError("invalid_credentials");
  session = { user: toSessionUser(user), persistent: remember };
  return session.user;
}

export async function mockRegister(fullName: string, email: string, password: string) {
  await delay();
  const normalized = email.toLowerCase();
  if (users.some((u) => u.email === normalized)) throw new MockApiError("email_taken");
  users.push({ id: `u-${users.length + 1}`, fullName, email: normalized, password, role: "employee" });
}

export async function mockRequestPasswordReset(_email: string) {
  await delay();
  // Same response whether or not the email exists, so accounts cannot be discovered.
}

export async function mockLogout() {
  await delay();
  session = null;
}

export async function mockGetSession() {
  return session?.user ?? null;
}
