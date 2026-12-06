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
    <EntrySplit fitPhone>
      <div className="flex flex-col items-center gap-8 text-center max-lg:gap-5 shortphone:gap-3 lg:items-start lg:text-start">
        <DisplayTitle centered lead={a.titleBefore} word={a.titleBrand} />
        <p className="max-w-[40ch] text-lg leading-relaxed text-ink-600 max-sm:text-base shortphone:text-sm">{a.lead}</p>
        {/* Phones: the two pills share one row (stacked under 360px) so the
            showcase keeps room on one screen. */}
        <div className="flex w-full flex-col gap-3 min-[360px]:flex-row min-[360px]:items-center sm:w-auto sm:flex-wrap sm:justify-center lg:justify-start">
          <ArrowButtonLink to="/login" className="max-sm:flex-1 max-sm:ps-5">
            {t.nav.login}
          </ArrowButtonLink>
          <ButtonLink to="/register" variant="secondary" size="lg" className={`${quietPill} max-sm:flex-1 max-sm:px-4`}>
            {t.nav.register}
          </ButtonLink>
        </div>
      </div>
    </EntrySplit>
  );
}
