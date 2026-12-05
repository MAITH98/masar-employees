// "/dashboard/fingerprint": the attendance device and who is still waiting to
// enrol. The browser never reads or stores fingerprints. Sample data only.
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { EmployeeRow, PageHeading, SampleChip, panel } from "./parts";

export function FingerprintPage() {
  const { t } = useI18n();
  const d = t.demo;
  const enrolled = d.employees.filter((e) => e.enrolled).length;
  const pending = d.employees.filter((e) => !e.enrolled);
  return (
    <>
      <PageHeading title={t.tour.nav.fingerprint} lead={d.pages.fingerprintLead} aside={<SampleChip />} />
      <div className="grid gap-4 lg:gap-6 desk:min-h-0 desk:flex-1 lg:grid-cols-12">
        <section className={`${panel} flex flex-col gap-8 p-6 text-ink-900 lg:p-7 lg:col-span-5 lg:self-start`}>
          <div className="flex items-start justify-between gap-3">
            <span className="font-bold">{d.pages.device}</span>
            <span className="flex items-center gap-2 text-sm font-bold text-success-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-success-500" />
              {d.pages.deviceOnline}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="self-start text-5xl font-bold tracking-tight text-ink-900 tabular-nums" dir="ltr">
              {enrolled}/{d.employees.length}
            </span>
            <span className="text-ink-600">{d.pages.enrolled(enrolled, d.employees.length)}</span>
            <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-neutral-900/[0.08]">
              <div className="h-full rounded-full bg-success-500" style={{ width: `${(enrolled / d.employees.length) * 100}%` }} />
            </div>
          </div>
        </section>
        <section aria-label={d.fingerprint.pending} className={`${panel} flex flex-col p-6 lg:col-span-7 lg:p-7 desk:min-h-0`}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 className="text-lg text-ink-900">{d.fingerprint.pending}</h2>
            <Badge tone="warning">{pending.length}</Badge>
          </div>
          <ul className="flex flex-col divide-y divide-neutral-900/[0.06] desk:min-h-0 desk:overflow-auto">
            {pending.map((employee) => (
              <EmployeeRow key={employee.name} employee={employee} />
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
