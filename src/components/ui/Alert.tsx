// Inline status message. Errors are announced as alerts, others politely.
import type { ReactNode } from "react";

type Tone = "error" | "success" | "info";

const tones: Record<Tone, string> = {
  error: "border-error-700 bg-error-50 text-error-700",
  success: "border-success-700 bg-success-50 text-success-700",
  info: "border-primary-200 bg-primary-50 text-primary-900",
};

export function Alert({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-control border-s-4 px-4 py-3 ${tones[tone]}`}
    >
      {children}
    </div>
  );
}
