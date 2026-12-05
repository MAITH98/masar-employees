// Client-side validation. Returns message keys (translated by the views).
// This only improves the experience; the server must repeat the same checks.
import type { AuthErrorKey } from "@/lib/i18n/ar";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FormErrors<Field extends string> = Partial<Record<Field | "form", AuthErrorKey>>;

export type LoginValues = { email: string; password: string; remember: boolean };
export type RegisterValues = { fullName: string; email: string; password: string };

const text = (formData: FormData, name: string) => String(formData.get(name) ?? "");

function emailError(email: string): AuthErrorKey | undefined {
  if (!email) return "emailRequired";
  if (!EMAIL_PATTERN.test(email)) return "emailInvalid";
}

function newPasswordError(password: string): AuthErrorKey | undefined {
  if (!password) return "passwordRequired";
  if (password.length < 8) return "passwordShort";
  if (!/\p{L}/u.test(password) || !/\d/.test(password)) return "passwordWeak";
}

const hasErrors = (errors: object) => Object.values(errors).some(Boolean);

export function parseLogin(formData: FormData) {
  const values: LoginValues = {
    email: text(formData, "email").trim(),
    // Passwords are never trimmed or changed.
    password: text(formData, "password"),
    remember: formData.get("remember") === "on",
  };
  const errors: FormErrors<"email" | "password"> = {
    email: emailError(values.email),
    password: values.password ? undefined : "passwordRequired",
  };
  return hasErrors(errors) ? { errors } : { values };
}

export function parseRegister(formData: FormData) {
  const values: RegisterValues = {
    fullName: text(formData, "fullName").trim(),
    email: text(formData, "email").trim(),
    password: text(formData, "password"),
  };
  const confirm = text(formData, "confirmPassword");
  const errors: FormErrors<"fullName" | "email" | "password" | "confirmPassword"> = {
    fullName: !values.fullName ? "nameRequired" : values.fullName.length < 2 ? "nameShort" : undefined,
    email: emailError(values.email),
    password: newPasswordError(values.password),
    confirmPassword: confirm !== values.password ? "confirmMismatch" : undefined,
  };
  return hasErrors(errors) ? { errors } : { values };
}

export function parseForgotPassword(formData: FormData) {
  const email = text(formData, "email").trim();
  const error = emailError(email);
  return error ? { errors: { email: error } as FormErrors<"email"> } : { values: { email } };
}
