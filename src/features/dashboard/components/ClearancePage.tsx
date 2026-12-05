// "/dashboard/clearance": the open clearance requests, each with its department
// approvals as a checkmark timeline. Sample data only.
import { useI18n } from "@/lib/i18n/I18nProvider";
import { ClearanceCard, PageHeading, SampleChip } from "./parts";

export function ClearancePage() {
  const { t } = useI18n();
  const d = t.demo;
  return (
    <>
      <PageHeading title={t.tour.nav.clearance} lead={d.pages.clearanceLead} aside={<SampleChip />} />
      <div className="grid gap-4 lg:gap-6 desk:min-h-0 desk:flex-1 lg:grid-cols-2">
        {d.pages.requests.map((request) => (
          <ClearanceCard key={request.name} title={`${request.name} · ${request.reason}`} approvedCount={request.approved} />
        ))}
      </div>
    </>
  );
}
