// Dashboard home ("/dashboard" signed in): greeting, a sand hero with the day's
// overview (clearance ring, three big numbers, the employee figure), the latest
// employees and the open clearance. Sample data only — the real dashboards will
// read from the backend, which also decides what each role sees.
import CountUp from "@/components/reactbits/CountUp";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";
import { ClearanceCard, EmployeeRow, SampleChip, panel, short } from "./parts";
import { isRoleName, useDisplayName } from "./useDisplayName";

export function DashboardHome({ user }: { user: SessionUser }) {
  const { lang, t } = useI18n();
  const d = t.demo;
  const displayName = useDisplayName(user);
  const done = d.approvedCount / d.departments.length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3 px-2 pt-1">
        <h1 key={lang} className="flex flex-col items-start font-display font-bold">
          <span className="text-xl leading-tight text-ink-600 motion-safe:animate-rise">{d.hello}</span>
          <span className="text-[36px] leading-[1.1] text-ink-900 motion-safe:animate-rise motion-safe:[animation-delay:120ms] desk:text-[clamp(28px,5dvh,48px)]">
            {displayName}
          </span>
        </h1>
        <div className="flex items-center gap-2 pb-1">
          {!isRoleName(user) && <span className="rounded-full bg-ink-900 px-3 py-1 text-sm font-bold text-white">{d.roles[user.role]}</span>}
          <SampleChip />
        </div>
      </div>

      {/* Hero: overview, numbers, ring, figure */}
      <div className="relative isolate grid gap-6 overflow-hidden rounded-[22px] bg-gradient-to-br from-accent-100 via-neutral-50 to-neutral-200 p-6 md:grid-cols-[auto_1fr] md:items-center desk:py-[clamp(0.75rem,2.6dvh,1.75rem)]">
        <div aria-hidden="true" className="absolute end-[4%] -bottom-[30%] -z-10 hidden size-72 rounded-full bg-[radial-gradient(circle,rgb(217_190_126/0.55),transparent_70%)] blur-xl lg:block" />
        <img
          src="/images/landing/hero-silhouette.webp"
          alt=""
          aria-hidden="true"
          width={900}
          height={1051}
          decoding="async"
          className="pointer-events-none absolute end-[3%] bottom-0 -z-10 hidden h-[92%] w-auto select-none lg:block"
        />
        <Ring value={done} label={d.ringLabel} />
        <div className="flex flex-col gap-4 lg:pe-[22%]">
          <div className={`flex flex-col ${short}`}>
            <span className="text-lg font-bold text-ink-900">{d.overview}</span>
            <span className="text-sm text-ink-600">{d.overviewLead}</span>
          </div>
          <ul className="grid grid-cols-3 gap-4">
            {d.stats.map((stat, index) => (
              <li key={stat.label} className="flex flex-col gap-1">
                <span className="text-sm text-ink-600">{stat.label}</span>
                <CountUp
                  to={stat.value}
                  duration={1.2}
                  trigger="load"
                  className={`font-display text-4xl leading-none font-bold md:text-5xl desk:text-[clamp(32px,6dvh,56px)] ${index === 0 ? "text-accent-700" : "text-ink-900"}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-3 desk:min-h-0 desk:flex-1 lg:grid-cols-12">
        <section aria-labelledby="demo-employees" className={`${panel} flex flex-col overflow-hidden p-5 lg:col-span-7 desk:min-h-0 desk:[@media(height<720px)]:py-3`}>
          <h2 id="demo-employees" className="mb-2 text-lg text-ink-900 desk:[@media(height<720px)]:mb-0">
            {d.employeesTitle}
          </h2>
          <ul className="flex flex-col divide-y divide-neutral-100 desk:min-h-0 desk:overflow-hidden">
            {d.employees.slice(0, 4).map((employee, index) => (
              <EmployeeRow
                key={employee.name}
                employee={employee}
                className={`desk:py-[clamp(0.3rem,1.1dvh,0.7rem)] ${index >= 2 ? "desk:[@media(height<680px)]:hidden" : ""} ${index === 3 ? "desk:[@media(height<760px)]:hidden" : ""}`}
              />
            ))}
          </ul>
        </section>
        <ClearanceCard title={d.clearanceTitle} approvedCount={d.approvedCount} className="lg:col-span-5" />
      </div>
    </>
  );
}

/** Progress ring, like the "11%" ring in the payment reference. */
function Ring({ value, label }: { value: number; label: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4 md:flex-col md:gap-2">
      <div className="relative size-24 shrink-0 desk:size-[clamp(4.5rem,13dvh,7rem)]">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(28 26 23 / 0.08)" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="var(--color-accent-700)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - value)}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-ink-900" dir="ltr">
          {Math.round(value * 100)}%
        </span>
      </div>
      <span className="text-sm font-bold text-ink-600">{label}</span>
    </div>
  );
}
