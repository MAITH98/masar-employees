// Primary call to action in the home style: a warm-ink pill with a round gold
// badge holding an arrow that points the reading way and nudges on hover.
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";

export function ArrowButtonLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <ButtonLink
      to={to}
      size="lg"
      className={`group gap-4 rounded-full !bg-ink-900 ps-7 pe-2 whitespace-nowrap !text-white hover:!bg-ink-600 focus-visible:!outline-ink-900 ${className}`}
    >
      {children}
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
  );
}

/** Quiet companion to ArrowButtonLink: an outlined warm-ink pill. */
export const quietPill =
  "rounded-full border border-neutral-300 bg-white px-7 !text-ink-900 hover:bg-neutral-100 focus-visible:!outline-ink-900";
