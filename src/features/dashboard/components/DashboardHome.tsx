// Dashboard home ("/dashboard" signed in): an Amiri greeting with the name in
// gold (the public pages' title style), four KPI tiles — the headcount on the one
// warm-ink card, the rest on glass —
// each with a small chart, then monthly hires (columns), employees by
// department (donut) and clearance progress (step bars). Sample data only — the
// real dashboards will read from the backend, which also decides what each role sees.
import type { ReactNode } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";
import { ColumnChart, Donut, MiniRing, Sparkline, StepBar } from "./charts";
import { inkCard } from "@/components/ui/surface";
import { SampleChip, panel } from "./parts";
import { isRoleName, useDisplayName } from "./useDisplayName";

export function DashboardHome({ user }: { user: SessionUser }) {
  const { lang, t } = useI18n();
  const d = t.demo;
  const c = d.charts;
  const displayName = useDisplayName(user);
  const openRequests = d.pages.requests.length;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <h1 key={lang} className="flex flex-wrap items-baseline gap-x-3 font-display font-bold motion-safe:animate-rise">
          <span className="text-[30px] leading-tight text-ink-900 desk:text-[clamp(26px,4.4dvh,40px)]">{d.hello}</span>
          <span className="text-[38px] leading-tight text-accent-700 desk:text-[clamp(32px,5.6dvh,52px)]">{displayName}</span>
        </h1>
        <div className="flex items-center gap-2">
          {!isRoleName(user) && <span className="rounded-full bg-ink-900 px-3 py-1 text-sm font-bold text-white">{d.roles[user.role]}</span>}
          <SampleChip />
        </div>
      </div>

      {/* KPI tiles: number first, a small visual beside it. */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
        <Kpi label={c.employees} value={<CountUp to={d.stats[0].value} duration={1.2} trigger="load" />} note={c.employeesDelta} noteTone="up" tone="ink">
          <Sparkline values={c.headcount} label={c.headcountLabel} color="var(--color-accent-300)" surface="var(--color-ink-900)" className="h-10 w-24" />
        </Kpi>
        <Kpi label={c.attendance} value={c.percent(c.attendanceValue)} note={c.attendanceNote}>
          <MiniRing value={c.attendanceValue} label={`${c.attendance} ${c.percent(c.attendanceValue)}`} />
        </Kpi>
        <Kpi label={c.enrolment} value={c.percent(c.enrolmentValue)} note={c.enrolmentNote}>
          <MiniRing value={c.enrolmentValue} label={`${c.enrolment} ${c.percent(c.enrolmentValue)}`} color="var(--color-success-500)" />
        </Kpi>
        <Kpi label={c.clearance} value={openRequests} note={c.clearanceNote}>
          <div aria-hidden="true" className="flex h-10 items-end gap-1">
            {d.pages.requests.map((request) => (
              <span
                key={request.name}
                className="w-2.5 rounded-t-[4px] bg-warning-500"
                style={{
                  height: `${(request.approved / d.departments.length) * 100}%`,
                }}
              />
            ))}
          </div>
        </Kpi>
      </ul>

      <div className="grid gap-4 lg:gap-6 desk:min-h-0 desk:flex-1 lg:grid-cols-12">
        <section aria-labelledby="chart-hires" className={`${panel} flex flex-col gap-4 p-6 lg:col-span-5 lg:p-7 desk:min-h-0`}>
          <ChartHead id="chart-hires" title={c.hiresTitle} lead={c.hiresLead} />
          <ColumnChart data={c.hires} label={c.hiresTitle} tip={c.hiresTip} />
        </section>

        <section aria-labelledby="chart-depts" className={`${panel} flex flex-col gap-4 p-6 lg:col-span-3 lg:p-7 desk:min-h-0 desk:overflow-hidden`}>
          <ChartHead id="chart-depts" title={c.deptTitle} />
          <Donut data={c.depts} label={c.deptTitle} totalLabel={c.total} />
        </section>

        <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-6 desk:min-h-0">
          <section aria-labelledby="chart-clearance" className={`${panel} flex shrink-0 flex-col gap-5 p-6 lg:p-7 desk:py-[clamp(1rem,2.8dvh,1.75rem)]`}>
            <ChartHead id="chart-clearance" title={c.progressTitle} />
            <ul className="flex flex-col gap-4 desk:gap-[clamp(0.5rem,2dvh,1.25rem)]">
              {d.pages.requests.map((request) => (
                <li key={request.name} className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-100 font-bold text-ink-900">
                      {Array.from(request.name)[0]}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-bold text-ink-900">{request.name}</span>
                      <span className="text-sm text-neutral-500">{request.reason}</span>
                    </span>
                    <span className="text-sm font-bold text-ink-900 tabular-nums" dir="ltr">
                      {c.steps(request.approved, d.departments.length)}
                    </span>
                  </div>
                  <StepBar done={request.approved} steps={d.departments} label={`${request.name}: ${d.clearanceMeta(request.approved)}`} />
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-600">
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-success-500" />
                {d.approved}
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-neutral-900/15" />
                {d.pending}
              </li>
            </ul>
          </section>

          <section aria-labelledby="chart-week" className={`${panel} flex flex-1 flex-col gap-4 p-6 lg:p-7 desk:min-h-0 desk:py-[clamp(1rem,2.8dvh,1.75rem)]`}>
            <ChartHead id="chart-week" title={c.weekTitle} />
            <ColumnChart data={c.week} label={c.weekTitle} tip={c.weekTip} />
          </section>
        </div>
      </div>
    </>
  );
}

function ChartHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 id={id} className="text-base font-bold text-ink-900">
        {title}
      </h2>
      {lead && <span className="text-xs text-neutral-500">{lead}</span>}
    </div>
  );
}

function Kpi({
  label,
  value,
  note,
  noteTone,
  tone = "glass",
  children,
}: {
  label: string;
  value: ReactNode;
  note: string;
  noteTone?: "up";
  tone?: "glass" | "ink";
  children: ReactNode;
}) {
  const ink = tone === "ink";
  return (
    <li className={`flex items-center justify-between gap-3 rounded-[26px] px-6 py-5 lg:px-7 desk:py-[clamp(0.75rem,2.2dvh,1.4rem)] ${ink ? inkCard : panel}`}>
      <div className="flex min-w-0 flex-col">
        <span className={`truncate text-sm ${ink ? "text-neutral-300" : "text-ink-600"}`}>{label}</span>
        <span className={`self-start text-3xl leading-tight font-bold tracking-tight tabular-nums ${ink ? "text-white" : "text-ink-900"}`} dir="ltr">
          {value}
        </span>
        <span
          className={`truncate text-xs ${
            noteTone === "up" ? `font-bold ${ink ? "text-success-300" : "text-success-700"}` : ink ? "text-neutral-300" : "text-neutral-500"
          }`}
        >
          {note}
        </span>
      </div>
      {children}
    </li>
  );
}
