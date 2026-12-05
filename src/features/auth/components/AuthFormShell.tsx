// Shared frame for auth forms: heading, notices, and focus on the first error after submit.
import { useEffect, useRef, type ReactNode } from "react";
import { Form } from "react-router";
import { Alert } from "@/components/ui/Alert";

type AuthFormShellProps = {
  title: string;
  subtitle: string;
  notice?: string;
  formError?: string;
  /** Changes on every failed submit so focus moves to the first problem. */
  errors?: object;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthFormShell({ title, subtitle, notice, formError, errors, footer, children }: AuthFormShellProps) {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!errors) return;
    const target = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]');
    if (target) {
      if (target.getAttribute("role") === "alert") target.setAttribute("tabindex", "-1");
      target.focus();
    }
  }, [errors]);

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[36px] leading-[1.2] desk:text-[clamp(36px,6dvh,52px)]">{title}</h1>
        <p className="text-neutral-600">{subtitle}</p>
      </header>

      <Form ref={formRef} method="post" noValidate className="flex flex-col gap-6">
        {notice && <Alert tone="success">{notice}</Alert>}
        {formError && <Alert tone="error">{formError}</Alert>}
        {children}
      </Form>

      {footer && <p className="text-center text-neutral-600">{footer}</p>}
    </div>
  );
}
