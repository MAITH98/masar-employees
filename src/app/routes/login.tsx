// Route "/login".
import { redirect, useActionData, useNavigation, useSearchParams, type ActionFunctionArgs } from "react-router";
import { submitLogin } from "@/features/auth/api";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { EntrySplit } from "@/features/landing/components/EntrySplit";
import { useI18n } from "@/lib/i18n/I18nProvider";

export async function action({ request }: ActionFunctionArgs) {
  const result = await submitLogin(await request.formData());
  return result.ok ? redirect("/dashboard") : result;
}

export function Component() {
  const result = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const { t } = useI18n();
  const notice = searchParams.get("registered") === "1" && !result ? t.auth.login.registered : undefined;

  return (
    <EntrySplit showcaseOnMobile={false}>
      <LoginForm errors={result?.errors} submitting={navigation.state === "submitting"} notice={notice} />
    </EntrySplit>
  );
}
