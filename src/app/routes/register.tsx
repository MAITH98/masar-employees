// Route "/register": create account.
import { redirect, useActionData, useNavigation, type ActionFunctionArgs } from "react-router";
import { submitRegister } from "@/features/auth/api";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { EntrySplit } from "@/features/landing/components/EntrySplit";

export async function action({ request }: ActionFunctionArgs) {
  const result = await submitRegister(await request.formData());
  return result.ok ? redirect("/login?registered=1") : result;
}

export function Component() {
  const result = useActionData<typeof action>();
  const navigation = useNavigation();
  return (
    <EntrySplit showcaseOnMobile={false}>
      <RegisterForm errors={result?.errors} submitting={navigation.state === "submitting"} />
    </EntrySplit>
  );
}
