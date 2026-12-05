// Route "/forgot-password".
import { useActionData, useNavigation, type ActionFunctionArgs } from "react-router";
import { submitForgotPassword } from "@/features/auth/api";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { EntrySplit } from "@/features/landing/components/EntrySplit";

export async function action({ request }: ActionFunctionArgs) {
  return submitForgotPassword(await request.formData());
}

export function Component() {
  const result = useActionData<typeof action>();
  const navigation = useNavigation();
  return (
    <EntrySplit showcaseOnMobile={false}>
      <ForgotPasswordForm
      errors={result && !result.ok ? result.errors : undefined}
      sentTo={result?.ok ? result.email : undefined}
        submitting={navigation.state === "submitting"}
      />
    </EntrySplit>
  );
}
