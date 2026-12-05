// Dashboard page visual (after the Eva reference): a phone tilted back in 3D
// showing the Masar mobile app, two floating cards angled in perspective on
// either side that fade out at their outer edges, and a soft gold / ocean glow
// behind. Decorative only: hidden from assistive technology.
import { Badge } from "@/components/ui/Badge";
import { LogoMark } from "@/components/ui/Logo";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { useI18n } from "@/lib/i18n/I18nProvider";

const ATTENDANCE = [0.92, 0.84, 0.97, 0.78, 0.9];

export function PhoneShowcase() {
  const { t } = useI18n();
  const s = t.access.showcase;

  return (
    <div aria-hidden="true" className="relative mx-auto flex w-full max-w-2xl items-center justify-center pt-6 pb-32 [perspective:1400px] min-[400px]:pb-20 sm:py-6">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-x-[6%] top-[18%] h-[46%] rounded-full bg-[radial-gradient(closest-side,rgb(217_190_126/0.45),rgb(217_190_126/0.12)_60%,transparent)] blur-2xl" />

      {/* Start-side card: attendance */}
      <div
        className="absolute start-0 top-[24%] z-0 w-[36%] [transform:rotateY(24deg)_rotateX(10deg)] motion-safe:animate-float [mask-image:linear-gradient(to_right,transparent,black_35%)] rtl:[transform:rotateY(-24deg)_rotateX(10deg)] rtl:[mask-image:linear-gradient(to_left,transparent,black_35%)]"
      >
        <div className="flex flex-col gap-3 rounded-card border border-white bg-white/90 p-4 text-[11px] shadow-raised backdrop-blur sm:text-[13px]">
          <span className="font-bold text-neutral-900">{s.attendanceTitle}</span>
          <div className="flex h-20 items-end gap-2">
            {ATTENDANCE.map((value, index) => (
              <span key={s.days[index]} className="flex flex-1 flex-col items-center gap-1">
                <span className={`w-full rounded-t-[6px] ${index === 2 ? "bg-accent-500" : "bg-primary-200"}`} style={{ height: `${value * 64}px` }} />
                <span className="text-[10px] text-neutral-500">{s.days[index]}</span>
              </span>
            ))}
          </div>
          <Badge tone="success">{s.fingerprintDone}</Badge>
        </div>
      </div>

      {/* The phone */}
      <div className="relative z-10 w-[42%] [transform:rotateX(16deg)_translateZ(40px)] sm:w-[34%] desk:max-w-[calc(58dvh*0.47)]">
        <PhoneMockup>
          <PhoneApp />
        </PhoneMockup>
      </div>

      {/* End-side card: clearance approvals */}
      <div
        className="absolute end-0 top-[30%] z-0 w-[36%] [transform:rotateY(-24deg)_rotateX(10deg)] motion-safe:animate-float [animation-delay:-3s] [mask-image:linear-gradient(to_left,transparent,black_35%)] rtl:[transform:rotateY(24deg)_rotateX(10deg)] rtl:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
      >
        <div className="flex flex-col gap-2 rounded-card border border-white bg-white/90 p-4 text-[11px] shadow-raised backdrop-blur sm:text-[13px]">
          <span className="font-bold text-neutral-900">{s.approvalsTitle}</span>
          {s.departments.map((department) => (
            <span key={department} className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-1.5">
              <span className="text-neutral-700">{department}</span>
              <span className="text-[11px] font-bold text-success-700">{s.approved}</span>
            </span>
          ))}
          <span className="mt-1 rounded-control bg-accent-500 py-2 text-center font-bold text-primary-900">{s.finalApprove}</span>
        </div>
      </div>
    </div>
  );
}

function PhoneApp() {
  const { t } = useI18n();
  const s = t.access.showcase;
  return (
    <div className="flex h-full flex-col text-[4.4cqw] leading-tight text-neutral-900">
      {/* Header with greeting */}
      <div className="bg-gradient-to-b from-primary-800 to-primary-600 px-[6%] pt-[14%] pb-[16%] text-white">
        <div className="mb-[6%] flex items-center justify-between text-[0.8em] font-bold">
          <span>{s.time}</span>
          <span className="flex gap-[0.25em]">
            <span className="size-[0.45em] rounded-full bg-white/80" />
            <span className="size-[0.45em] rounded-full bg-white/80" />
            <span className="size-[0.45em] rounded-full bg-white/50" />
          </span>
        </div>
        <div className="flex items-center gap-[0.6em]">
          <LogoMark surface="dark" className="size-[2.2em]" />
          <span className="flex flex-col">
            <span className="text-[0.85em] text-primary-100">{s.greeting}</span>
            <span className="font-display text-[1.5em] font-bold">{s.name}</span>
          </span>
        </div>
      </div>

      {/* Content, overlapping the header */}
      <div className="-mt-[10%] flex flex-1 flex-col gap-[0.7em] px-[5%]">
        <div className="flex flex-col gap-[0.6em] rounded-[0.9em] bg-white p-[0.9em] shadow-raised">
          <div className="flex items-center justify-between">
            <span className="font-bold">{s.clearanceTitle}</span>
            <span className="text-[0.8em] text-neutral-600">{s.clearanceMeta}</span>
          </div>
          <div className="flex gap-[0.3em]">
            {[0, 1, 2, 3, 4].map((index) => (
              <span key={index} className={`h-[0.4em] flex-1 rounded-full ${index < 3 ? "bg-success-700" : index === 3 ? "bg-accent-300" : "bg-neutral-200"}`} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[0.6em]">
          {[
            { label: s.employees, value: s.employeesValue },
            { label: s.enrolments, value: s.enrolmentsValue },
          ].map((tile) => (
            <div key={tile.label} className="flex flex-col gap-[0.2em] rounded-[0.9em] bg-white p-[0.9em] shadow-raised">
              <span className="font-display text-[1.8em] font-bold text-primary-800">{tile.value}</span>
              <span className="text-[0.8em] text-neutral-600">{tile.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-[0.5em] rounded-[0.9em] bg-white p-[0.9em] shadow-raised">
          <span className="font-bold">{s.activityTitle}</span>
          {s.activity.map((item, index) => (
            <span key={item.label} className="flex items-center gap-[0.5em] text-[0.85em]">
              <span className={`size-[0.6em] shrink-0 rounded-full ${index === 0 ? "bg-accent-500" : "bg-primary-300"}`} />
              <span className="flex-1 truncate">{item.label}</span>
              <span className="text-neutral-500">{item.time}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="mx-[5%] mb-[7%] grid grid-cols-4 gap-[0.2em] rounded-[1.2em] bg-white p-[0.4em] shadow-raised">
        {s.tabs.map((tab, index) => (
          <span
            key={tab}
            className={`flex flex-col items-center gap-[0.25em] rounded-[0.8em] py-[0.5em] text-[0.7em] font-bold ${
              index === 0 ? "bg-primary-900 text-accent-300" : "text-neutral-500"
            }`}
          >
            <span className={`size-[1.2em] rounded-full ${index === 0 ? "bg-accent-300" : "bg-neutral-300"}`} />
            {tab}
          </span>
        ))}
      </div>
    </div>
  );
}
