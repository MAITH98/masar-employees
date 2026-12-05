// Model: auth calls to the backend (mock for now) and the form submit logic.
import {
  MockApiError,
  mockLogin,
  mockLogout,
  mockRegister,
  mockRequestPasswordReset,
} from "@/lib/api/mock-server";
import type { AuthErrorKey } from "@/lib/i18n/ar";
import { parseForgotPassword, parseLogin, parseRegister } from "./schema";


const errorCode = (error: unknown) => (error instanceof MockApiError ? error.code : null);

export async function submitLogin(formData: FormData) {
  const parsed = parseLogin(formData);
  if ("errors" in parsed) return { ok: false as const, errors: parsed.errors };
  const { email, password, remember } = parsed.values;
  try {
    await mockLogin(email, password, remember);
    return { ok: true as const };
  } catch (error) {
    // One message for wrong email or wrong password, so accounts cannot be discovered.
    const form: AuthErrorKey = errorCode(error) === "invalid_credentials" ? "invalidCredentials" : "generic";
    return { ok: false as const, errors: { form } };
  }
}

export async function submitRegister(formData: FormData) {
  const parsed = parseRegister(formData);
  if ("errors" in parsed) return { ok: false as const, errors: parsed.errors };
  const { fullName, email, password } = parsed.values;
  try {
    await mockRegister(fullName, email, password);
    return { ok: true as const };
  } catch (error) {
    if (errorCode(error) === "email_taken") return { ok: false as const, errors: { email: "emailTaken" as AuthErrorKey } };
    return { ok: false as const, errors: { form: "generic" as AuthErrorKey } };
  }
}

export async function submitForgotPassword(formData: FormData) {
  const parsed = parseForgotPassword(formData);
  if ("errors" in parsed) return { ok: false as const, errors: parsed.errors };
  try {
    await mockRequestPasswordReset(parsed.values.email);
    return { ok: true as const, email: parsed.values.email };
  } catch {
    return { ok: false as const, errors: { form: "generic" as AuthErrorKey } };
  }
}

export function logout() {
  return mockLogout();
}
