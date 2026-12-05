// Status badge. Tones map to system colours: success = approved, warning = pending,
// error = rejected, neutral = waiting / inactive.
import type { ReactNode } from "react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

const tones: Record<BadgeTone, string> = {
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  error: "bg-error-50 text-error-700",
  neutral: "bg-neutral-100 text-neutral-600",
};

export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-bold whitespace-nowrap ${tones[tone]}`}>
      {children}
    </span>
  );
}
