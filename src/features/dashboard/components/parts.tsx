// Small pieces shared by the dashboard pages: the page heading, the frosted glass
// panel, an employee row, and the clearance card with its checkmark timeline.
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n/I18nProvider";

// Light frosted glass: translucent white, blurred backdrop, a bright inner edge.
export const glass =
  "border border-white/80 bg-white/60 backdrop-blur-2xl backdrop-saturate-150 " +
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_14px_36px_-20px_rgb(14_31_43/0.22)]";
export const panel = `rounded-[26px] ${glass}`;
export const short = "desk:[@media(height<720px)]:hidden";

export function PageHeading({ title, lead, aside }: { title: string; lead?: string; aside?: ReactNode }) {
  const { lang } = useI18n();
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 px-2 pt-1">
      <div key={lang} className="flex flex-col">
        <h1 className="text-[28px] leading-[1.15] font-bold tracking-tight text-ink-900 motion-safe:animate-rise desk:text-[clamp(24px,4dvh,34px)]">{title}</h1>
        {lead && <p className="text-ink-600">{lead}</p>}
      </div>
      {aside && <div className="flex items-center gap-2 pb-1">{aside}</div>}
    </div>
  );
}

export function SampleChip() {
  const { t } = useI18n();
  return <span className={`rounded-full px-3 py-1 text-sm text-ink-600 ${glass}`}>{t.demo.sample}</span>;
}

type Employee = { name: string; dept: string; enrolled: boolean };

export function EmployeeRow({ employee, className = "" }: { employee: Employee; className?: string }) {
  const { t } = useI18n();
  return (
    <li className={`flex flex-col items-start gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${className}`}>
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 font-bold text-primary-600">
          {Array.from(employee.name)[0]}
        </span>
        <span className="flex flex-col">
          <span className="font-bold text-ink-900">{employee.name}</span>
          <span className={`text-sm text-ink-600 ${short}`}>{employee.dept}</span>
        </span>
      </span>
      <Badge tone={employee.enrolled ? "success" : "warning"}>{employee.enrolled ? t.demo.fingerprint.done : t.demo.fingerprint.pending}</Badge>
    </li>
  );
}

/** Clearance card: departments down a vertical checkmark timeline, on glass. */
export function ClearanceCard({
  title,
  approvedCount,
  footer = true,
  className = "",
}: {
  title: string;
  approvedCount: number;
  footer?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  const d = t.demo;
  return (
    <section className={`${panel} flex flex-col gap-4 overflow-hidden p-5 text-ink-900 desk:min-h-0 desk:[@media(height<720px)]:gap-2 desk:[@media(height<720px)]:py-3 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg">{title}</h2>
        <span className="shrink-0 rounded-full bg-neutral-900/[0.05] px-3 py-1 text-sm text-ink-600">{d.clearanceMeta(approvedCount)}</span>
      </div>
      <ol className="flex flex-col desk:min-h-0">
        {d.departments.map((department, index) => {
          const approved = index < approvedCount;
          const last = index === d.departments.length - 1;
          return (
            <li key={department} className="relative flex items-center gap-3 py-2 desk:py-[clamp(0.1rem,0.9dvh,0.6rem)]">
              {!last && (
                <span
                  aria-hidden="true"
                  className={`absolute start-4 top-1/2 h-full w-0.5 -translate-x-1/2 rtl:translate-x-1/2 ${index + 1 < approvedCount ? "bg-success-500" : "bg-neutral-900/10"}`}
                />
              )}
              <span
                className={`relative flex size-8 shrink-0 items-center justify-center rounded-full desk:[@media(height<720px)]:size-6 ${
                  approved ? "bg-success-500 text-white" : "border-2 border-warning-500 bg-white text-warning-500"
                }`}
              >
                {approved ? (
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                ) : (
                  <span aria-hidden="true" className="size-2 rounded-full bg-warning-500" />
                )}
              </span>
              <span className="flex-1 text-ink-900">{department}</span>
              <span className={`text-sm font-bold ${approved ? "text-success-700" : "text-warning-700"}`}>{approved ? d.approved : d.pending}</span>
            </li>
          );
        })}
      </ol>
      {footer && (
        <div className={`mt-auto flex items-center justify-between gap-3 rounded-[18px] bg-neutral-900/[0.04] p-4 ${short}`}>
          <span className="text-sm text-ink-600">{d.finalLocked}</span>
          <span className="shrink-0 rounded-full bg-warning-50 px-3 py-1 text-sm font-bold text-warning-700">{d.pending}</span>
        </div>
      )}
    </section>
  );
}
