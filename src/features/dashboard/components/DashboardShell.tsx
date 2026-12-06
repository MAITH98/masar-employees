// Signed-in app frame: no site header or footer, no outer card. A near-white
// background with frosted white panels: a glass icon sidebar whose warm-ink
// pill slides to the current page (like the public nav), and the page beside it. The avatar at the
// foot of the sidebar opens an account sheet with the language switch, links
// to the website and contact, and log out. Below lg the sidebar becomes a tab bar
// floating at the bottom centre (the logo leaves it; the account sheet opens upward).
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Form, Link, NavLink } from "react-router";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { LogoMark } from "@/components/ui/Logo";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";
import { CHAPTER_ICONS } from "@/features/landing/components/SystemTour";
import { glass } from "@/components/ui/surface";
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

const railItem =
  "flex size-11 items-center justify-center rounded-full transition-colors lg:rounded-[14px] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900";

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

  return (
    <section className="flex w-full flex-1 bg-neutral-50 p-3 max-lg:pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:p-5 lg:p-7 desk:min-h-0 desk:py-[clamp(1rem,3dvh,1.75rem)]">
      <div className="mx-auto flex w-full flex-col gap-4 lg:flex-row lg:gap-7 desk:min-h-0">
        {/* Below lg: a tab bar floating at the bottom centre, like a mobile app's.
            From lg: the icon rail on the start side. */}
        <nav
          aria-label={t.demo.menu}
          className={
            "z-40 flex shrink-0 items-center gap-2 rounded-full p-1.5 " +
            "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-[calc(0.75rem+env(safe-area-inset-bottom))] max-lg:mx-auto max-lg:w-fit " +
            `lg:relative lg:w-[72px] lg:flex-col lg:rounded-[26px] lg:px-0 lg:py-4 ${glass}`
          }
        >
          <Link to="/dashboard" aria-label={t.tour.nav.home} className="rounded-card focus-visible:outline-2 focus-visible:outline-ink-900 max-lg:hidden lg:mb-4">
            <LogoMark surface="light" className="size-9 lg:size-10" />
          </Link>

          <ul className="flex gap-1 lg:flex-col lg:gap-2">
            {sections.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  aria-label={item.label}
                  title={item.label}
                  className={({ isActive }) => `relative ${railItem} ${isActive ? "text-white" : "text-ink-600 hover:bg-white/80 hover:text-ink-900"}`}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="rail-pill"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-ink-900 lg:rounded-[14px] shadow-[0_6px_14px_-6px_rgb(28_26_23/0.6)]"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                        />
                      )}
                      <span className="relative">{item.icon}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="flex gap-1 border-s border-neutral-200 ps-2 lg:mt-auto lg:flex-col lg:gap-2 lg:border-s-0 lg:ps-0">
            <li>
              <AccountSheet user={user} />
            </li>
          </ul>
        </nav>

        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-6 desk:min-h-0 desk:gap-[clamp(0.9rem,2.6dvh,1.5rem)]">{children}</div>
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
    // Below lg the sheet is placed against the whole tab bar (centred above it), so
    // only from lg is this wrapper its positioning box.
    <div ref={rootRef} className="lg:relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t.demo.openAccount}
        aria-expanded={open}
        aria-controls={sheetId}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-full bg-accent-100 font-bold text-ink-900 ring-accent-500 transition-shadow hover:ring-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 aria-expanded:ring-2"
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
          `absolute -inset-x-3 bottom-full z-50 mb-3 rounded-[26px] border border-white bg-[#fdfcf9]/97 p-4 text-ink-900 shadow-[0_24px_60px_-20px_rgb(28_26_23/0.45)] ` +
          "lg:inset-x-auto lg:start-full lg:bottom-0 lg:ms-3 lg:mb-0 lg:w-72"
        }
      >
        <div className="flex items-center gap-3 border-b border-neutral-900/[0.06] pb-3">
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-accent-100 font-bold text-ink-900">
            {Array.from(name)[0]}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-bold">{name}</span>
            <span className="truncate text-sm text-ink-600" dir="ltr">
              {user.email}
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-neutral-900/[0.06] py-3">
          <span className="font-bold text-ink-600">{t.demo.language}</span>
          <LanguageToggle />
        </div>

        <ul className="flex flex-col border-b border-neutral-900/[0.06] py-2">
          <li>
            <Link to="/" className="flex min-h-11 items-center rounded-card px-2 font-bold hover:bg-white/80">
              {t.demo.site}
            </Link>
          </li>
          <li>
            <Link to="/contact" className="flex min-h-11 items-center rounded-card px-2 font-bold hover:bg-white/80">
              {t.nav.contact}
            </Link>
          </li>
        </ul>

        <Form method="post" action="/logout" className="pt-2">
          <button
            type="submit"
            className="flex min-h-11 w-full items-center gap-3 rounded-card px-2 font-bold text-error-700 hover:bg-error-50 focus-visible:outline-2 focus-visible:outline-error-700"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 rtl:-scale-x-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4" />
            </svg>
            {t.nav.logout}
          </button>
        </Form>
      </div>
    </div>
  );
}
