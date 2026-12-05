// Site footer: the header's mirror image (light glass) — the same inset night-blue panel with
// its rounded corners on top (the header's are at the bottom), the gradient
// running the other way and the gold hairline on the edge facing the page.
// Same 72px height and inset width as the header. One quiet row: copyright and
// style guide at the start, the Nahj credit at the end.
import { Link } from "react-router";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="relative shrink-0 px-2 pb-2 md:px-3">
      <div className="relative flex h-18 items-center rounded-panel border border-neutral-200 bg-white/80 backdrop-blur-xl px-4 shadow-[0_-4px_12px_-8px_rgb(28_26_23/0.25)] md:px-6">
        <span aria-hidden="true" className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 text-sm text-ink-600">
          <div className="flex items-center gap-3">
            <span>
              <span dir="ltr">© 2026</span>
              <span className="max-md:hidden"> {t.appName}</span>
            </span>
            <span aria-hidden="true" className="size-1 rounded-full bg-accent-500" />
            <Link
              to="/style-guide"
              className="flex min-h-11 items-center rounded-full px-2 font-bold text-ink-900 hover:underline focus-visible:outline-2 focus-visible:outline-ink-900"
            >
              {t.styleGuide.link}
            </Link>
          </div>

          <a
            href="https://nahj.tech/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.footer.poweredBy} Nahj Tech`}
            className="flex min-h-11 items-center gap-2 rounded-full px-2 hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-ink-900"
          >
            <span aria-hidden="true" className="max-md:hidden">{t.footer.poweredBy}</span>
            <img src="/brand/nahj-logo.png" alt="" className="h-5 w-auto brightness-0 opacity-80" loading="lazy" />
          </a>
        </div>
      </div>
    </footer>
  );
}
