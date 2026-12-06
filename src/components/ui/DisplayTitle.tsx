// Page title in the home style: a lead line in warm ink, then the key word
// larger in bronze below it, both rising in once. `nudge` shifts an Arabic key
// word outward when its first letter starts well inside its box (e.g. ك).
import { useI18n } from "@/lib/i18n/I18nProvider";

/** `centered`: centred on phones and tablets, start-aligned from lg up (landing pages). */
export function DisplayTitle({ lead, word, nudge = false, centered = false }: { lead: string; word: string; nudge?: boolean; centered?: boolean }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <h1 key={lang} className={`flex flex-col font-display font-bold ${centered ? "items-center text-center lg:items-start lg:text-start" : "items-start"}`}>
      <span
        className={
          "leading-[1.15] text-ink-900 motion-safe:animate-rise " +
          (ar ? "text-[40px] desk:text-[clamp(36px,6.4dvh,60px)]" : "text-[34px] desk:text-[clamp(30px,5.2dvh,50px)]") +
          (centered ? " shortphone:text-[30px]" : "")
        }
      >
        {lead}
      </span>
      <span
        className={
          "inline-block leading-[1.05] text-accent-700 motion-safe:animate-rise motion-safe:[animation-delay:140ms] " +
          (ar ? `${nudge ? (centered ? "lg:-ms-[0.12em] " : "-ms-[0.12em] ") : ""}text-[64px] desk:text-[clamp(56px,11dvh,104px)]` : "text-[52px] desk:text-[clamp(44px,8.6dvh,84px)]") +
          (centered ? " shortphone:text-[46px]" : "")
        }
      >
        {word}
      </span>
    </h1>
  );
}
