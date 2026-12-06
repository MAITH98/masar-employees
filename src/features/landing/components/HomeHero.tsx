// Home hero (after the Worksy reference), in light mode with no card around it,
// on a 12-column grid aligned to the header/footer: words in 4 columns, a stage
// in 8 with a faint sail-gold halo, an Omani employee seen from behind (ChatGPT
// silhouette) standing on the footer in front of a monitor playing the Masar
// walkthrough. The title block sits on the centre line of the monitor's screen.
// The walkthrough's controls (play/pause with a progress ring, the current
// scene, prev/next) sit inside the screen, bottom centre, like a video player's.
import { ButtonLink } from "@/components/ui/Button";
import { MonitorMockup } from "@/components/ui/MonitorMockup";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { CHAPTER_ICONS, TourScreen, useTour, type Tour } from "./SystemTour";

export function HomeHero() {
  const { lang, t } = useI18n();
  const tour = useTour();

  return (
    // Same outer gutter as the header and footer, then the same max-w-7xl box.
    <section className="flex w-full flex-1 px-6 md:px-9 desk:min-h-0">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-6 py-6 sm:gap-8 sm:py-8 desk:grid desk:grid-cols-12 desk:gap-x-10 desk:py-0">
        {/* Words: 4 of 12 columns on the start side. The column is the same height
            as the stage and exactly half its width minus one gap, so it can work
            out the monitor's size and place the title block on the centre line of
            the monitor's screen. */}
        <div className="relative z-20 desk:col-span-4 desk:h-full desk:[container-type:size] desk:[--mon:min(calc((200cqw+2.5rem)*0.84),calc((100cqh-6rem)*0.72*1.55))] desk:[--mtop:max(2rem,calc((100cqh-var(--mon)*0.68)/2-4cqh))]">
          <div className="flex flex-col items-center gap-8 text-center desk:absolute desk:items-start desk:text-start desk:inset-x-0 desk:top-[calc(var(--mtop)+var(--mon)*0.315)] desk:-translate-y-1/2">
            {/* Centred on phones and tablets; start-aligned beside the stage on desktop. */}
            {/* "رحلة الموظف" in warm ink, then the goal word "كاملة" larger in
                bronze. Gold only on the button badge; no blue. */}
            <h1 key={lang} className="flex flex-col items-center font-display font-bold desk:items-start">
              <span
                className={
                  "leading-[1.15] text-ink-900 motion-safe:animate-rise " +
                  (lang === "ar" ? "text-[44px] desk:text-[clamp(40px,7dvh,68px)]" : "text-[36px] desk:text-[clamp(32px,5.6dvh,56px)]")
                }
              >
                {t.landing.titleLead}
              </span>
              <span
                className={
                  "inline-block leading-[1.05] text-accent-700 motion-safe:animate-rise motion-safe:[animation-delay:140ms] " +
                  (lang === "ar" ? "desk:-ms-[0.12em] text-[72px] desk:text-[clamp(64px,12dvh,116px)]" : "text-[56px] desk:text-[clamp(48px,9dvh,92px)]")
                }
              >
                {t.landing.titleRest}
              </span>
            </h1>
            <ButtonLink
              to="/dashboard"
              size="lg"
              className="group gap-4 rounded-full !bg-ink-900 ps-7 pe-2 whitespace-nowrap !text-white hover:!bg-ink-600 focus-visible:!outline-ink-900"
            >
              {t.landing.primaryCta}
              <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-accent-500 text-ink-900">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </ButtonLink>
          </div>
        </div>

        {/* Stage: 8 of 12 columns on the end side. The monitor sits flush with the
            end edge; the employee stands on the footer in front of the monitor's
            start edge, with a faint gold halo behind him. Both scale with the
            monitor so they stay in proportion at every size. */}
        <div className="relative desk:col-span-8 desk:h-full desk:[container-type:size] desk:[--mon:min(84cqw,calc((100cqh-6rem)*0.72*1.55))] desk:[--mtop:max(2rem,calc((100cqh-var(--mon)*0.68)/2-4cqh))]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute start-[2cqw] bottom-[18cqh] -z-10 hidden size-[min(52cqh,calc(var(--mon)*0.6))] rounded-full bg-[radial-gradient(circle,rgb(217_190_126/0.38)_0%,rgb(217_190_126/0.12)_42%,transparent_70%)] blur-2xl desk:block"
          />

          <div className="relative z-0 desk:absolute desk:end-0 desk:top-[var(--mtop)] desk:w-[var(--mon)]">
            <MonitorMockup>
              <TourScreen tour={tour} />
              {/* Playback controls, like a video player's: bottom centre of the white
                  content area (offset by the 24% sidebar on the start side). On
                  phones the screen is too small, so they sit under the monitor. */}
              <div className="absolute inset-x-0 bottom-[5%] z-30 flex justify-center ps-[24%] pe-2 max-sm:hidden">
                <TourPill tour={tour} />
              </div>
            </MonitorMockup>
            <div className="mt-4 flex justify-center sm:hidden">
              <TourPill tour={tour} showTitle />
            </div>
          </div>

          <img
            src="/images/landing/hero-silhouette.webp"
            alt=""
            aria-hidden="true"
            width={900}
            height={1051}
            decoding="async"
            className="pointer-events-none absolute start-0 bottom-0 z-10 hidden h-[min(70cqh,calc(var(--mon)*0.78))] w-auto select-none desk:block"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Worksy's "NEW · Introducing…" pill, as the walkthrough's controls: play/pause
 * wrapped in a progress ring, the current scene's icon and title, prev / next.
 */
function TourPill({ tour, showTitle = false }: { tour: Tour; showTitle?: boolean }) {
  const { t } = useI18n();
  if (tour.still) return null;
  const feature = t.landing.features[tour.scene];
  const Icon = CHAPTER_ICONS[tour.scene];
  const ring = 2 * Math.PI * 15;
  const chip =
    "flex size-11 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100 " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

  return (
    <div
      role="group"
      aria-label={t.tour.controls}
      className="glass flex items-center gap-1 rounded-full border border-neutral-300 p-1 text-sm text-neutral-900 shadow-raised"
    >
      <button
        type="button"
        onClick={() => tour.setPaused((value) => !value)}
        aria-label={tour.paused ? t.tour.play : t.tour.pause}
        className="relative flex size-11 items-center justify-center rounded-full bg-primary-900 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
      >
        <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--color-accent-300)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={ring}
            strokeDashoffset={ring * (1 - tour.sceneT)}
          />
        </svg>
        <svg viewBox="0 0 24 24" className="relative size-4" fill="currentColor" aria-hidden="true">
          {tour.paused ? <path d="M8.5 5.5v13L19 12z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
        </svg>
      </button>

      <span aria-live="polite" className="flex items-center gap-2 px-2 font-bold @max-[26rem]:hidden">
        <span aria-hidden="true" className="text-accent-700 [&_svg]:size-5">
          <Icon />
        </span>
        <span className={`whitespace-nowrap ${showTitle ? "max-[359px]:hidden" : "max-sm:hidden"}`}>{feature.title}</span>
        <span className="text-neutral-600" dir="ltr">
          {tour.scene + 1}/{tour.scenes}
        </span>
      </span>

      <button type="button" onClick={() => tour.goTo(tour.scene - 1)} aria-label={t.tour.prev} className={chip}>
        <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>
      <button type="button" onClick={() => tour.goTo(tour.scene + 1)} aria-label={t.tour.next} className={chip}>
        <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
