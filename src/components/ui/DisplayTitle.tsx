// Page title in the home style: a lead line in warm ink, then the key word
// larger in bronze below it, both rising in once. `nudge` shifts an Arabic key
// word outward when its first letter starts well inside its box (e.g. ك).
import { useI18n } from "@/lib/i18n/I18nProvider";

export function DisplayTitle({ lead, word, nudge = false }: { lead: string; word: string; nudge?: boolean }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <h1 key={lang} className="flex flex-col items-start font-display font-bold">
      <span
        className={
          "leading-[1.15] text-ink-900 motion-safe:animate-rise " +
          (ar ? "text-[40px] desk:text-[clamp(36px,6.4dvh,60px)]" : "text-[34px] desk:text-[clamp(30px,5.2dvh,50px)]")
        }
      >
        {lead}
      </span>
      <span
        className={
          "inline-block leading-[1.05] text-accent-700 motion-safe:animate-rise motion-safe:[animation-delay:140ms] " +
          (ar ? `${nudge ? "-ms-[0.12em] " : ""}text-[64px] desk:text-[clamp(56px,11dvh,104px)]` : "text-[52px] desk:text-[clamp(44px,8.6dvh,84px)]")
        }
      >
        {word}
      </span>
    </h1>
  );
}
