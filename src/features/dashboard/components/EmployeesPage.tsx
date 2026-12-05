// "/dashboard/employees": every employee with their department and fingerprint
// status. Sample data only.
import { useI18n } from "@/lib/i18n/I18nProvider";
import { EmployeeRow, PageHeading, SampleChip, panel } from "./parts";

export function EmployeesPage() {
  const { t } = useI18n();
  const d = t.demo;
  return (
    <>
      <PageHeading title={t.tour.nav.employees} lead={d.pages.employeesLead} aside={<SampleChip />} />
      <section aria-label={t.tour.nav.employees} className={`${panel} flex flex-col p-6 lg:p-7 desk:min-h-0 desk:flex-1`}>
        <p className="mb-2 text-sm font-bold text-ink-600">{d.pages.employeesCount(d.employees.length)}</p>
        <ul className="grid gap-x-8 divide-y divide-neutral-900/[0.06] desk:min-h-0 desk:overflow-auto lg:grid-cols-2 lg:divide-y-0">
          {d.employees.map((employee) => (
            <EmployeeRow key={employee.name} employee={employee} className="lg:border-b lg:border-neutral-900/[0.06]" />
          ))}
        </ul>
      </section>
    </>
  );
}
