// Public navigation: Home, Dashboard, Contact. A centred pill from md up;
// below md a menu button opens the same links as a vertical list (no sideways rows).
import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useI18n } from "@/lib/i18n/I18nProvider";

// Login, create account and forgot password belong to the Dashboard entry.
const DASHBOARD_PATHS = ["/dashboard", "/login", "/register", "/forgot-password"];

function usePublicLinks() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  return [
    { to: "/", label: t.nav.home, active: pathname === "/" },
    { to: "/dashboard", label: t.nav.dashboard, active: DASHBOARD_PATHS.includes(pathname) },
    { to: "/contact", label: t.nav.contact, active: pathname === "/contact" },
  ];
}

// Links in a frosted dock; the current page's pill slides between them (Linky).
export function DesktopNav() {
  const { t } = useI18n();
  const links = usePublicLinks();
  return (
    <nav aria-label={t.nav.label} className="max-md:hidden">
      <ul className="flex items-center gap-1 rounded-full bg-neutral-100 p-1 shadow-[inset_0_1px_2px_rgb(28_26_23/0.06)]">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              aria-current={link.active ? "page" : undefined}
              className={
                "relative flex min-h-11 items-center rounded-full px-5 font-bold transition-colors " +
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 " +
                (link.active ? "text-white" : "text-ink-600 hover:bg-white hover:text-ink-900")
              }
            >
              {link.active && (
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-ink-900 shadow-[0_6px_14px_-6px_rgb(28_26_23/0.6)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileNav() {
  const { t } = useI18n();
  const links = usePublicLinks();
  const [open, setOpen] = useState(false);
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = links.find((link) => link.active)?.label ?? t.nav.menu;

  // Close on Escape (focus back to the button) and on a press outside the menu.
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
    <div ref={rootRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 font-bold text-ink-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900"
      >
        {current}
        <svg viewBox="0 0 24 24" className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={listId}
        hidden={!open}
        className="absolute inset-x-4 top-full mt-2 rounded-panel border border-neutral-200 bg-white p-2 shadow-raised"
      >
        <ul className="flex flex-col">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setOpen(false)}
                aria-current={link.active ? "page" : undefined}
                className={
                  "flex min-h-12 items-center rounded-card px-4 font-bold " +
                  (link.active ? "bg-ink-900 text-white" : "text-ink-900 hover:bg-neutral-100")
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-2 border-t border-neutral-200 pt-2">
          <div className="flex justify-center">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
