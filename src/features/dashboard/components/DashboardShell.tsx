// Signed-in app frame: no site header or footer — a rounded app window with a
// dark icon sidebar (the dashboard pages, then the website and contact links
// that used to live in the header) and the page beside it. The avatar at the
// foot of the sidebar opens an account sheet with the language switch and log
// out. On small screens the sidebar becomes a top bar.
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Form, Link, NavLink } from "react-router";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { LogoMark } from "@/components/ui/Logo";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";
import { CHAPTER_ICONS } from "@/features/landing/components/SystemTour";
import { useDisplayName } from "./useDisplayName";

const iconClass = "size-5";

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20H4z" />
      <path d="M9.5 20v-5h5v5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const railItem =
  "flex size-11 items-center justify-center rounded-[14px] transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300";

export function DashboardShell({ user, children }: { user: SessionUser; children: ReactNode }) {
  const { t } = useI18n();
  const sections = [
    { to: "/dashboard", label: t.tour.nav.home, icon: <HomeIcon /> },
    ...(["employees", "fingerprint", "clearance"] as const).map((key, index) => {
      const Icon = CHAPTER_ICONS[index];
      return {
        to: `/dashboard/${key}`,
        label: t.tour.nav[key],
        icon: (
          <span className="[&_svg]:size-5">
            <Icon />
          </span>
        ),
      };
    }),
  ];
  const site = [
    { to: "/", label: t.demo.site, icon: <GlobeIcon /> },
    { to: "/contact", label: t.nav.contact, icon: <MailIcon /> },
  ];

  return (
    <section className="flex w-full flex-1 p-2 md:p-3 desk:min-h-0">
      <div className="mx-auto flex w-full flex-col gap-3 rounded-[30px] border border-neutral-200 bg-neutral-100 p-3 shadow-[0_6px_20px_-12px_rgb(28_26_23/0.3)] lg:flex-row desk:min-h-0">
        <nav
          aria-label={t.demo.menu}
          className="flex shrink-0 items-center gap-2 rounded-[22px] bg-ink-900 px-3 py-2 lg:w-[72px] lg:flex-col lg:px-0 lg:py-4"
        >
          <Link to="/dashboard" aria-label={t.tour.nav.home} className="rounded-card focus-visible:outline-2 focus-visible:outline-accent-300 lg:mb-4">
            <LogoMark surface="dark" className="size-9 lg:size-10" />
          </Link>

          <ul className="flex gap-1 lg:flex-col lg:gap-2">
            {sections.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  aria-label={item.label}
                  title={item.label}
                  className={({ isActive }) =>
                    `${railItem} ${isActive ? "bg-accent-500 text-ink-900" : "text-neutral-300 hover:bg-white/10 hover:text-white"}`
                  }
                >
                  {item.icon}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="ms-auto flex gap-1 lg:ms-0 lg:mt-auto lg:flex-col lg:gap-2">
            {site.map((item) => (
              <li key={item.to} className="max-sm:hidden">
                <Link to={item.to} aria-label={item.label} title={item.label} className={`${railItem} text-neutral-300 hover:bg-white/10 hover:text-white`}>
                  {item.icon}
                </Link>
              </li>
            ))}
            <li>
              <AccountSheet user={user} />
            </li>
          </ul>
        </nav>

        <div className="flex min-w-0 flex-1 flex-col gap-3 desk:min-h-0">{children}</div>
      </div>
    </section>
  );
}

/** Avatar button + a small sheet: who is signed in, the language switch, log out. */
function AccountSheet({ user }: { user: SessionUser }) {
  const { t } = useI18n();
  const name = useDisplayName(user);
  const [open, setOpen] = useState(false);
  const sheetId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Opening moves focus into the sheet (its first control) so keyboard users land in it.
  useEffect(() => {
    if (open) sheetRef.current?.querySelector<HTMLElement>("button, a")?.focus();
  }, [open]);

  // Close on Escape (focus back to the avatar) and on a press outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t.demo.openAccount}
        aria-expanded={open}
        aria-controls={sheetId}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-full bg-accent-100 font-bold text-ink-900 ring-accent-500 transition-shadow hover:ring-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300 aria-expanded:ring-2"
      >
        {Array.from(name)[0]}
      </button>

      <div
        ref={sheetRef}
        id={sheetId}
        role="dialog"
        aria-label={t.demo.account}
        hidden={!open}
        className={
          "absolute end-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-[22px] border border-neutral-200 bg-white p-4 text-ink-900 shadow-[0_18px_40px_-18px_rgb(28_26_23/0.45)] " +
          "lg:start-full lg:end-auto lg:top-auto lg:bottom-0 lg:ms-3 lg:mt-0"
        }
      >
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-3">
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-accent-100 font-bold">
            {Array.from(name)[0]}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-bold">{name}</span>
            <span className="truncate text-sm text-ink-600" dir="ltr">
              {user.email}
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 py-3">
          <span className="font-bold text-ink-600">{t.demo.language}</span>
          <LanguageToggle />
        </div>

        <ul className="flex flex-col pt-2 sm:hidden">
          <li>
            <Link to="/" className="flex min-h-11 items-center rounded-card px-2 font-bold hover:bg-neutral-100">
              {t.demo.site}
            </Link>
          </li>
          <li>
            <Link to="/contact" className="flex min-h-11 items-center rounded-card px-2 font-bold hover:bg-neutral-100">
              {t.nav.contact}
            </Link>
          </li>
        </ul>

        <Form method="post" action="/logout" className="pt-2">
          <button
            type="submit"
            className="flex min-h-11 w-full items-center gap-3 rounded-card px-2 font-bold text-error-700 hover:bg-error-50 focus-visible:outline-2 focus-visible:outline-error-700"
          >
            <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4" />
            </svg>
            {t.nav.logout}
          </button>
        </Form>
      </div>
    </div>
  );
}
