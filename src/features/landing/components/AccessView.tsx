// View "/dashboard" when signed out: the way in — log in or create an account — beside a
// phone showing the Masar app with floating cards (PhoneShowcase). Same title,
// button and colour language as the home page: warm ink, bronze, gold; no blue.
import { ArrowButtonLink, quietPill } from "@/components/ui/ArrowButton";
import { ButtonLink } from "@/components/ui/Button";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { EntrySplit } from "./EntrySplit";

export function AccessView() {
  const { t } = useI18n();
  const a = t.access;

  return (
    <EntrySplit>
      <div className="flex flex-col items-start gap-8">
        <DisplayTitle lead={a.titleBefore} word={a.titleBrand} />
        <p className="max-w-[40ch] text-lg leading-relaxed text-ink-600">{a.lead}</p>
        <div className="flex flex-wrap items-center gap-3">
          <ArrowButtonLink to="/login">{t.nav.login}</ArrowButtonLink>
          <ButtonLink to="/register" variant="secondary" size="lg" className={quietPill}>
            {t.nav.register}
          </ButtonLink>
        </div>
      </div>
    </EntrySplit>
  );
}
