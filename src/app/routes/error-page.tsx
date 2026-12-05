// Fallback for unexpected errors. Shows a safe message, never the raw error.
import { useI18n } from "@/lib/i18n/I18nProvider";

export function Component() {
  const { t } = useI18n();
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-4 px-4 py-24 md:px-8" role="alert">
      <h1 className="text-[32px]">{t.error.title}</h1>
      <p className="text-neutral-600">{t.error.body}</p>
      <a href="/" className="font-bold text-primary-700 underline underline-offset-4">
        {t.nav.home}
      </a>
    </main>
  );
}
