// AR/EN switch: a segmented track (same finish as the header nav) with a
// warm-ink knob that slides to the active language. Both labels share one face,
// weight and size so they read as a pair. Announced as a switch named
// "English" (on = English).
import { useI18n } from "@/lib/i18n/I18nProvider";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, toggleLang } = useI18n();
  const english = lang === "en";
  const label = (active: boolean) => (active ? "text-white" : "text-ink-600 group-hover:text-ink-900");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={english}
      aria-label="English"
      lang="en"
      onClick={toggleLang}
      dir="ltr"
      className={
        "group relative inline-grid h-11 grid-cols-2 items-center rounded-full bg-neutral-100 p-1 font-bold " +
        "shadow-[inset_0_1px_2px_rgb(28_26_23/0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 " +
        className
      }
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink-900 shadow-[0_6px_14px_-6px_rgb(28_26_23/0.6)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
          english ? "translate-x-full" : "translate-x-0"
        }`}
      />
      <span aria-hidden="true" lang="ar" className={`relative z-10 w-11 text-center text-sm leading-none transition-colors ${label(!english)}`}>
        ع
      </span>
      <span aria-hidden="true" className={`relative z-10 w-11 text-center text-sm transition-colors ${label(english)}`}>
        EN
      </span>
    </button>
  );
}
