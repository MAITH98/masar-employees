// Dashboard home ("/dashboard" signed in): a short greeting, four glass KPI tiles
// that each carry a small chart, then monthly hires (columns), employees by
// department (donut) and clearance progress (step bars). Sample data only — the
// real dashboards will read from the backend, which also decides what each role sees.
import type { ReactNode } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";
import { ColumnChart, Donut, MiniRing, Sparkline, StepBar } from "./charts";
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
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
        <h1
          key={lang}
          className="flex items-baseline gap-2 text-[26px] leading-tight font-bold tracking-tight text-ink-900 motion-safe:animate-rise desk:text-[clamp(22px,3.6dvh,32px)]"
        >
          <span className="font-normal text-ink-600">{d.hello}</span>
          {displayName}
        </h1>
        <div className="flex items-center gap-2">
          {!isRoleName(user) && (
            <span className="rounded-full bg-ink-900 px-3 py-1 text-sm font-bold text-white">
              {d.roles[user.role]}
            </span>
          )}
          <SampleChip />
        </div>
      </div>

      {/* KPI tiles: number first, a small visual beside it. */}
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label={c.employees}
          value={
            <CountUp to={d.stats[0].value} duration={1.2} trigger="load" />
          }
          note={c.employeesDelta}
          noteTone="up"
        >
          <Sparkline
            values={c.headcount}
            label={c.headcountLabel}
            className="h-10 w-24"
          />
        </Kpi>
        <Kpi
          label={c.attendance}
          value={c.percent(c.attendanceValue)}
          note={c.attendanceNote}
        >
          <MiniRing
            value={c.attendanceValue}
            label={`${c.attendance} ${c.percent(c.attendanceValue)}`}
          />
        </Kpi>
        <Kpi
          label={c.enrolment}
          value={c.percent(c.enrolmentValue)}
          note={c.enrolmentNote}
        >
          <MiniRing
            value={c.enrolmentValue}
            label={`${c.enrolment} ${c.percent(c.enrolmentValue)}`}
            color="var(--color-success-500)"
          />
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

      <div className="grid gap-3 desk:min-h-0 desk:flex-1 lg:grid-cols-12">
        <section
          aria-labelledby="chart-hires"
          className={`${panel} flex flex-col gap-3 p-5 lg:col-span-5 desk:min-h-0`}
        >
          <ChartHead id="chart-hires" title={c.hiresTitle} lead={c.hiresLead} />
          <ColumnChart data={c.hires} label={c.hiresTitle} tip={c.hiresTip} />
        </section>

        <section
          aria-labelledby="chart-depts"
          className={`${panel} flex flex-col gap-3 p-5 lg:col-span-3 desk:min-h-0 desk:overflow-hidden`}
        >
          <ChartHead id="chart-depts" title={c.deptTitle} />
          <Donut data={c.depts} label={c.deptTitle} totalLabel={c.total} />
        </section>

        <div className="flex flex-col gap-3 lg:col-span-4 desk:min-h-0">
          <section
            aria-labelledby="chart-clearance"
            className={`${panel} flex shrink-0 flex-col gap-4 p-5`}
          >
            <ChartHead id="chart-clearance" title={c.progressTitle} />
            <ul className="flex flex-col gap-4 desk:gap-[clamp(0.5rem,2dvh,1.25rem)]">
              {d.pages.requests.map((request) => (
                <li key={request.name} className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-50 font-bold text-primary-600"
                    >
                      {Array.from(request.name)[0]}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-bold text-ink-900">
                        {request.name}
                      </span>
                      <span className="text-sm text-neutral-500">
                        {request.reason}
                      </span>
                    </span>
                    <span
                      className="text-sm font-bold text-ink-900 tabular-nums"
                      dir="ltr"
                    >
                      {c.steps(request.approved, d.departments.length)}
                    </span>
                  </div>
                  <StepBar
                    done={request.approved}
                    steps={d.departments}
                    label={`${request.name}: ${d.clearanceMeta(request.approved)}`}
                  />
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-600">
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-success-500"
                />
                {d.approved}
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-neutral-900/15"
                />
                {d.pending}
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="chart-week"
            className={`${panel} flex flex-1 flex-col gap-3 p-5 desk:min-h-0`}
          >
            <ChartHead id="chart-week" title={c.weekTitle} />
            <ColumnChart data={c.week} label={c.weekTitle} tip={c.weekTip} />
          </section>
        </div>
      </div>
    </>
  );
}

function ChartHead({
  id,
  title,
  lead,
}: {
  id: string;
  title: string;
  lead?: string;
}) {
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
  children,
}: {
  label: string;
  value: ReactNode;
  note: string;
  noteTone?: "up";
  children: ReactNode;
}) {
  return (
    <li
      className={`${panel} flex items-center justify-between gap-3 px-5 py-4 desk:py-[clamp(0.6rem,1.8dvh,1rem)]`}
    >
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm text-ink-600">{label}</span>
        <span
          className="self-start text-3xl leading-tight font-bold tracking-tight text-ink-900 tabular-nums"
          dir="ltr"
        >
          {value}
        </span>
        <span
          className={`truncate text-xs ${noteTone === "up" ? "font-bold text-success-700" : "text-neutral-500"}`}
        >
          {note}
        </span>
      </div>
      {children}
    </li>
  );
}
