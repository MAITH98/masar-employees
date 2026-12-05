// View: request a password-reset link, then a neutral "check your email" state.
import { Link } from "react-router";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import type { AuthErrorKey } from "@/lib/i18n/ar";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { FormErrors } from "../schema";
import { AuthFormShell } from "./AuthFormShell";

type ForgotPasswordFormProps = {
  errors?: FormErrors<"email">;
  submitting: boolean;
  sentTo?: string;
};

export function ForgotPasswordForm({ errors, submitting, sentTo }: ForgotPasswordFormProps) {
  const t = useI18n().t.auth;
  const message = (key?: AuthErrorKey) => (key ? t.errors[key] : undefined);
  if (sentTo) {
    return (
      <div className="flex w-full max-w-md flex-col gap-6" role="status">
        <h1 className="font-display text-[36px] leading-[1.2] desk:text-[clamp(36px,6dvh,52px)]">{t.forgot.sentTitle}</h1>
        <p className="text-neutral-600">{t.forgot.sentBody(sentTo)}</p>
        <ButtonLink to="/login" size="lg" className="w-full">
          {t.forgot.backToLogin}
        </ButtonLink>
      </div>
    );
  }

  return (
    <AuthFormShell
      title={t.forgot.title}
      subtitle={t.forgot.subtitle}
      formError={message(errors?.form)}
      errors={errors}
      footer={
        <Link to="/login" className="font-bold text-primary-700 underline-offset-4 hover:underline">
          {t.forgot.backToLogin}
        </Link>
      }
    >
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
      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? t.forgot.submitting : t.forgot.submit}
      </Button>
    </AuthFormShell>
  );
}
