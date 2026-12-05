// 404, in the home page's language: the title and a way back on the start side;
// on the end side a giant "404" in sand with the Omani employee standing on the
// footer, looking at it — the same figure who watches the monitor on Home.
// `inApp` renders a compact version inside the signed-in dashboard shell.
import { ArrowButtonLink, quietPill } from "@/components/ui/ArrowButton";
import { ButtonLink } from "@/components/ui/Button";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function NotFoundView({ inApp = false }: { inApp?: boolean }) {
  const { t } = useI18n();
  const n = t.notFound;

  const words = (
    <div className="flex flex-col items-start gap-6">
      <span className="rounded-full bg-accent-100 px-3 py-1 text-sm font-bold text-accent-700" dir="ltr">
        404
      </span>
      <DisplayTitle lead={n.lead} word={n.word} />
      <p className="max-w-[40ch] text-lg leading-relaxed text-ink-600">{n.body}</p>
      <div className="flex flex-wrap items-center gap-3">
        <ArrowButtonLink to={inApp ? "/dashboard" : "/"}>{inApp ? n.toDashboard : t.nav.home}</ArrowButtonLink>
        {!inApp && (
          <ButtonLink to="/contact" variant="secondary" size="lg" className={quietPill}>
            {t.nav.contact}
          </ButtonLink>
        )}
      </div>
    </div>
  );

  if (inApp) {
    return <div className="flex flex-1 items-center rounded-[26px] border border-white/80 bg-white/60 p-8 backdrop-blur-2xl md:p-12">{words}</div>;
  }

  return (
    <section className="flex w-full flex-1 px-6 md:px-9 desk:min-h-0">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 py-10 lg:grid-cols-12 lg:gap-x-10 desk:h-full desk:py-0">
        <div className="lg:col-span-5">{words}</div>

        <div aria-hidden="true" className="relative hidden h-full lg:col-span-7 lg:block">
          <span className="absolute inset-x-0 top-1/2 -translate-y-[60%] text-center font-display text-[clamp(160px,34dvh,340px)] leading-none font-bold text-neutral-200 select-none">
            404
          </span>
          <div className="absolute start-[42%] bottom-[12%] size-[40dvh] rounded-full bg-[radial-gradient(circle,rgb(217_190_126/0.35),transparent_70%)] blur-2xl" />
          <img
            src="/images/landing/hero-silhouette.webp"
            alt=""
            width={900}
            height={1051}
            decoding="async"
            className="absolute start-[38%] bottom-0 h-[min(56dvh,30rem)] w-auto select-none"
          />
        </div>
      </div>
    </section>
  );
}
