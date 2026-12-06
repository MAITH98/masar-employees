// Public navigation: Home, Dashboard, Contact. A centred pill from md up;
// below md a two-line menu button drops a sheet under the header (over a dimmed
// page): numbered links in the display face, the current page in bronze with a
// gold dot, and the language switch in a quiet footer row. No sideways rows.
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  const reduceMotion = useReducedMotion();
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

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
      {/* Icon-only menu button, no outline: two lines ("=") that turn and meet
          in a cross ("×") while the menu is open. */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t.nav.menu}
        onClick={() => setOpen((value) => !value)}
        className="relative flex size-11 shrink-0 items-center justify-center rounded-full text-ink-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900"
      >
        <span aria-hidden="true" className="relative block h-3 w-6">
          <span
            className={`absolute inset-x-0 h-0.5 rounded-full bg-current transition-[top,rotate] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${
              open ? "top-[5px] rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute inset-x-0 h-0.5 rounded-full bg-current transition-[top,rotate] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${
              open ? "top-[5px] -rotate-45" : "top-[10px]"
            }`}
          />
        </span>
      </button>

      {/* The scrim is portalled to <body>: the header's backdrop blur would
          otherwise trap a fixed layer inside the header bar. */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="scrim"
              aria-hidden="true"
              className="fixed inset-0 z-20 bg-ink-900/25 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id={listId}
            className="absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-panel border border-neutral-200 bg-white shadow-raised"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gold hairline on the edge facing the header, like the header's own. */}
            <span aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />

            <ul className="flex flex-col p-2">
              {links.map((link, index) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25, delay: reduceMotion ? 0 : 0.04 + index * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    aria-current={link.active ? "page" : undefined}
                    className={
                      "group flex min-h-16 items-center gap-4 rounded-card px-4 transition-colors " +
                      "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink-900 " +
                      (link.active ? "bg-neutral-100" : "hover:bg-neutral-50")
                    }
                  >
                    <span aria-hidden="true" dir="ltr" className="w-5 text-xs font-bold text-accent-700 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 font-display text-[26px] leading-tight font-bold ${link.active ? "text-accent-700" : "text-ink-900"}`}>
                      {link.label}
                    </span>
                    {link.active ? (
                      <span aria-hidden="true" className="size-2 rounded-full bg-accent-500" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5 text-neutral-400 transition-[color,translate] group-hover:translate-x-0.5 group-hover:text-ink-900 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    )}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-neutral-200 bg-neutral-50 px-6 py-3">
              <span className="text-sm font-bold text-ink-600">{t.demo.language}</span>
              <LanguageToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
