// View: login form with "remember me" and a forgot-password link.
import { Link } from "react-router";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { PasswordField, TextField } from "@/components/ui/TextField";
import type { AuthErrorKey } from "@/lib/i18n/ar";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { FormErrors } from "../schema";
import { AuthFormShell } from "./AuthFormShell";

type LoginFormProps = {
  errors?: FormErrors<"email" | "password">;
  submitting: boolean;
  notice?: string;
};

export function LoginForm({ errors, submitting, notice }: LoginFormProps) {
  const t = useI18n().t.auth;
  const message = (key?: AuthErrorKey) => (key ? t.errors[key] : undefined);
  return (
    <AuthFormShell
      title={t.login.title}
      subtitle={t.login.subtitle}
      notice={notice}
      formError={message(errors?.form)}
      errors={errors}
      footer={
        <>
          {t.login.noAccount}{" "}
          <Link to="/register" className="font-bold text-primary-700 underline-offset-4 hover:underline">
            {t.login.registerLink}
          </Link>
        </>
      }
    >
      <TextField
        label={t.email}
        name="email"
        maxLength={254}
        type="email"
        inputMode="email"
        autoComplete="username"
        dir="ltr"
        required
        requiredLabel={t.required}
        error={message(errors?.email)}
      />
      <PasswordField
        label={t.password}
        name="password"
        maxLength={128}
        autoComplete="current-password"
        required
        requiredLabel={t.required}
        showLabel={t.showPassword}
        hideLabel={t.hidePassword}
        error={message(errors?.password)}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <Checkbox name="remember" label={t.login.remember} helper={t.login.rememberHelp} />
        <Link
          to="/forgot-password"
          className="flex min-h-11 shrink-0 items-center font-bold text-primary-700 underline-offset-4 hover:underline"
        >
          {t.login.forgot}
        </Link>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? t.login.submitting : t.login.submit}
      </Button>
    </AuthFormShell>
  );
}
