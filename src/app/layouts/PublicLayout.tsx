// Public site frame. Header: a floating light-glass bar (white, blurred, hairline
// border, gold hairline on its lower edge) with the logo, a segmented nav whose
// warm-ink pill slides to the current page, and the AR/EN switch. The footer
// (SiteFooter) is its mirror, same size and finish.
// Routes with handle.fitViewport (Home, Dashboard, Contact) fill exactly one
// screen on desktop, with no page scroll.
import { Form, Link, Outlet, useLoaderData, useLocation, useMatches } from "react-router";
import { Button } from "@/components/ui/Button";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Logo } from "@/components/ui/Logo";
import { getSession } from "@/lib/auth";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { DesktopNav, MobileNav } from "./PublicNav";
import { SiteFooter } from "./SiteFooter";

export async function loader() {
  return { user: await getSession() };
}

/** fitViewport: one screen on desktop; fitPhone: also one screen on upright phones and tablets. */
export type PublicHandle = { fitViewport?: boolean; fitPhone?: boolean };

export function PublicLayout() {
  const { user } = useLoaderData<typeof loader>();
  const { t } = useI18n();
  const handles = useMatches().map((match) => match.handle as PublicHandle | undefined);
  const fitViewport = handles.some((handle) => handle?.fitViewport);
  const fitPhone = handles.some((handle) => handle?.fitPhone);
  const { pathname } = useLocation();
  // Signed in on the dashboard: the app shell has its own sidebar, so no site header/footer.
  const appMode = Boolean(user) && (pathname === "/dashboard" || pathname.startsWith("/dashboard/"));

  if (appMode) {
    return (
      <div className="flex min-h-dvh flex-col desk:h-dvh desk:overflow-hidden">
        <main className="flex min-h-0 flex-1 flex-col">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className={`flex min-h-dvh flex-col ${fitViewport ? "desk:h-dvh desk:overflow-hidden" : ""} ${fitPhone ? "fitphone:h-dvh fitphone:overflow-hidden" : ""}`}>
      <header className="relative z-30 shrink-0 px-2 pt-2 md:px-3">
        <div className="relative flex h-18 items-center rounded-panel border border-neutral-200 bg-white/80 backdrop-blur-xl px-3 shadow-[0_4px_12px_-8px_rgb(28_26_23/0.25)] sm:px-4 md:px-6">
          <span aria-hidden="true" className="absolute inset-x-10 -bottom-px h-px bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 sm:gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Link to="/" aria-label={t.nav.home} className="justify-self-start rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900">
            <Logo name={t.appName} tagline={t.brandTagline} />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2 justify-self-end">
            <LanguageToggle className="max-md:hidden" />
            {user && (
              <Form method="post" action="/logout" className="max-md:hidden">
                <Button type="submit" variant="secondary" className="rounded-full">
                  {t.nav.logout}
                </Button>
              </Form>
            )}
            <MobileNav />
          </div>
        </div>
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  );
}
