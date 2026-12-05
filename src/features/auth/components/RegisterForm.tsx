// View: create-account form. The role is assigned later by an admin, never chosen here.
import { Link } from "react-router";
import { Button } from "@/components/ui/Button";
import { PasswordField, TextField } from "@/components/ui/TextField";
import type { AuthErrorKey } from "@/lib/i18n/ar";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { FormErrors } from "../schema";
import { AuthFormShell } from "./AuthFormShell";

type RegisterFormProps = {
  errors?: FormErrors<"fullName" | "email" | "password" | "confirmPassword">;
  submitting: boolean;
};

export function RegisterForm({ errors, submitting }: RegisterFormProps) {
  const t = useI18n().t.auth;
  const message = (key?: AuthErrorKey) => (key ? t.errors[key] : undefined);
  return (
    <AuthFormShell
      title={t.register.title}
      subtitle={t.register.subtitle}
      formError={message(errors?.form)}
      errors={errors}
      footer={
        <>
          {t.register.haveAccount}{" "}
          <Link to="/login" className="font-bold text-primary-700 underline-offset-4 hover:underline">
            {t.register.loginLink}
          </Link>
        </>
      }
    >
      <TextField
        label={t.register.fullName}
        name="fullName"
        maxLength={100}
        autoComplete="name"
        required
        requiredLabel={t.required}
        error={message(errors?.fullName)}
      />
      <TextField
        label={t.email}
        name="email"
        maxLength={254}
        type="email"
        inputMode="email"
        autoComplete="email"
        dir="ltr"
        required
        requiredLabel={t.required}
        error={message(errors?.email)}
      />
      <PasswordField
        label={t.password}
        name="password"
        maxLength={128}
        autoComplete="new-password"
        required
        requiredLabel={t.required}
        helper={t.register.passwordHelp}
        showLabel={t.showPassword}
        hideLabel={t.hidePassword}
        error={message(errors?.password)}
      />
      <PasswordField
        label={t.register.confirmPassword}
        name="confirmPassword"
        maxLength={128}
        autoComplete="new-password"
        required
        requiredLabel={t.required}
        showLabel={t.showPassword}
        hideLabel={t.hidePassword}
        error={message(errors?.confirmPassword)}
      />

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? t.register.submitting : t.register.submit}
      </Button>
    </AuthFormShell>
  );
}
