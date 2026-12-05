// A looping, scripted walkthrough of Masar (after Linky's tour). One clock
// drives a fixed timeline and every frame is derived from it; a "You" cursor
// glides to elements marked `data-aim` and presses them.
//
// Scenes: add an employee (6-step wizard) · enrol a fingerprint · approve a
// clearance. `useTour` owns the clock; `TourScreen` draws the mini dashboard
// (shown inside the home hero's monitor); the controls live in the hero.
//
// The screen is decoration only (hidden from assistive technology, nothing in
// it takes focus). Under reduced motion the clock stands still and each scene
// shows its finished state.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { LogoMark } from "@/components/ui/Logo";
import { useI18n } from "@/lib/i18n/I18nProvider";

const SCENE = 7000;
const SCENES = 3;
const LOOP = SCENE * SCENES;
const FRAME = 50;

type View = "home" | "employees" | "fingerprint" | "clearance";
type Aim = { target: string; pressed: boolean };

/** 0 before `from`, 1 after `to`, eased between. */
function span(t: number, from: number, to: number) {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

const typed = (text: string, progress: number) => {
  const chars = Array.from(text);
  return chars.slice(0, Math.round(chars.length * progress)).join("");
};

// Wizard: five "Next" presses reach step 6, then "Save".
const NEXT_PRESSES = [0.58, 0.62, 0.66, 0.7, 0.74].map((start) => [start, start + 0.025] as const);
const SAVE_PRESS = [0.8, 0.83] as const;
// Clearance: the four departments approve at these moments, then HR's final press.
const APPROVALS = [0.2, 0.3, 0.4, 0.5];
const FINAL_PRESS = [0.7, 0.74] as const;

function aimAt(scene: number, t: number): Aim {
  const at = (target: string, from = -1, to = -1): Aim => ({ target, pressed: t >= from && t < to });
  if (scene === 0) {
    if (t < 0.12) return at("nav-employees", 0.08, 0.12);
    if (t < 0.3) return at("add", 0.24, 0.28);
    if (t < 0.55) return at("name");
    if (t < 0.86) {
      const pressed = [...NEXT_PRESSES, SAVE_PRESS].some(([from, to]) => t >= from && t < to);
      return { target: "next", pressed };
    }
    return at("rest");
  }
  if (scene === 1) {
    if (t < 0.12) return at("nav-fingerprint", 0.08, 0.12);
    if (t < 0.32) return at("start", 0.24, 0.28);
    return at("status");
  }
  if (t < 0.12) return at("nav-clearance", 0.08, 0.12);
  if (t < 0.55) return at("progress");
  if (t < 0.8) return at("final", FINAL_PRESS[0], FINAL_PRESS[1]);
  return at("rest");
}

function viewAt(scene: number, t: number): View {
  const pressedNav = t >= 0.1;
  if (scene === 0) return pressedNav ? "employees" : "home";
  if (scene === 1) return pressedNav ? "fingerprint" : "employees";
  return pressedNav ? "clearance" : "fingerprint";
}

const reducedMotionQuery = () => window.matchMedia?.("(prefers-reduced-motion: reduce)");
const subscribeMotion = (onChange: () => void) => {
  const query = reducedMotionQuery();
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
};

/** The walkthrough's clock, script position and cursor, shared by its screen and controls. */
export function useTour() {
  const { lang } = useI18n();
  const still = useSyncExternalStore(subscribeMotion, () => reducedMotionQuery()?.matches ?? false, () => false);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ left: 40, top: 40 });

  // The clock: stands still under reduced motion or when paused.
  useEffect(() => {
    if (still || paused) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min(now - last, 250);
      last = now;
      setElapsed((current) => (current + delta) % LOOP);
    }, FRAME);
    return () => window.clearInterval(id);
  }, [still, paused]);

  const scene = Math.min(SCENES - 1, Math.floor(elapsed / SCENE));
  const sceneT = still ? 1 : (elapsed - scene * SCENE) / SCENE;
  const aim = aimAt(scene, sceneT);
  const view = viewAt(scene, sceneT);

  // The cursor rests on whatever element its target names, measured where it
  // renders — so it lands true in either language and at any width.
  useLayoutEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const measure = () => {
      const element = screen.querySelector<HTMLElement>(`[data-aim="${aim.target}"]`);
      if (!element) return;
      const box = screen.getBoundingClientRect();
      const rect = element.getBoundingClientRect();
      setCursor({ left: rect.left - box.left + rect.width / 2, top: rect.top - box.top + rect.height / 2 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(screen);
    return () => observer.disconnect();
  }, [aim.target, view, lang]);

  const goTo = (index: number) => setElapsed(((index + SCENES) % SCENES) * SCENE + (still ? SCENE - 1 : 0));

  return { still, scene, scenes: SCENES, sceneT, aim, view, cursor, screenRef, paused, setPaused, goTo };
}

export type Tour = ReturnType<typeof useTour>;

/** The mini Masar dashboard the walkthrough plays on. Decoration only. */
export function TourScreen({ tour }: { tour: Tour }) {
  const { t } = useI18n();
  const { screenRef, view, scene, sceneT, still, cursor, aim } = tour;
  return (
    <div ref={screenRef} aria-hidden="true" className="relative flex h-full w-full bg-neutral-50 text-[2.2cqw] leading-tight text-neutral-900 select-none">
      <Sidebar view={view} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-[1.2em] py-[0.7em]">
          <span className="font-bold">{t.tour.nav[view]}</span>
          <span className="rounded-full bg-primary-50 px-[0.7em] py-[0.25em] text-[0.8em] font-bold text-primary-700">{t.tour.role}</span>
        </div>
        <div className="relative min-h-0 flex-1 p-[1.2em]">
          {view === "home" && <HomeScreen />}
          {view === "employees" && <EmployeesScreen t={scene === 0 ? sceneT : 1} live={scene === 0} />}
          {view === "fingerprint" && <FingerprintScreen t={scene === 1 ? sceneT : 1} />}
          {view === "clearance" && <ClearanceScreen t={sceneT} />}
          <span data-aim="rest" className="absolute end-[14%] bottom-[16%] size-1" />
        </div>
      </div>
      {!still && <TourCursor left={cursor.left} top={cursor.top} pressed={aim.pressed} label={t.tour.you} />}
    </div>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-6",
} as const;

export const CHAPTER_ICONS = [
  () => (
    <svg {...iconProps}>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M18.5 8v6M15.5 11h6" />
    </svg>
  ),
  () => (
    <svg {...iconProps}>
      <path d="M7.5 5.5A7 7 0 0 1 19 11v1.5M5 9.5A7 7 0 0 0 5 12c0 3 .7 5.4 2 7.5" />
      <path d="M8.5 12a3.5 3.5 0 0 1 7 0c0 2.6-.5 5-1.5 7M12 12c0 3.2-.6 5.8-2 8M16 19.5c1-1.6 2-3.6 2.4-5.5" />
    </svg>
  ),
  () => (
    <svg {...iconProps}>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5V3.5h6v1M8.5 13l2.5 2.5 4.5-5" />
    </svg>
  ),
];

function Sidebar({ view }: { view: View }) {
  const { t } = useI18n();
  const items: View[] = ["home", "employees", "fingerprint", "clearance"];
  return (
    <div className="flex w-[24%] shrink-0 flex-col gap-[0.35em] bg-primary-900 p-[0.8em] text-primary-100">
      <div className="mb-[0.6em] flex items-center gap-[0.45em] font-display text-[1.15em] font-bold text-white">
        <LogoMark surface="dark" className="size-[1.8em]" />
        {t.access.titleBrand}
      </div>
      {items.map((item) => (
        <span
          key={item}
          data-aim={`nav-${item}`}
          className={`rounded-[0.5em] px-[0.7em] py-[0.5em] font-bold transition-colors duration-300 ${
            view === item ? "bg-neutral-50 text-primary-900" : ""
          }`}
        >
          {t.tour.nav[item]}
        </span>
      ))}
    </div>
  );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[0.7em] border border-neutral-200 bg-white p-[1em] ${className}`}>{children}</div>;
}

function HomeScreen() {
  const { t } = useI18n();
  const tiles = [
    { label: t.tour.nav.employees, value: "128" },
    { label: t.tour.nav.fingerprint, value: "3" },
    { label: t.tour.nav.clearance, value: "2" },
  ];
  return (
    <div className="grid grid-cols-3 gap-[0.8em]">
      {tiles.map((tile) => (
        <Panel key={tile.label} className="flex flex-col gap-[0.3em]">
          <span className="text-[0.8em] text-neutral-600">{tile.label}</span>
          <span className="font-display text-[2em] font-bold text-primary-800">{tile.value}</span>
        </Panel>
      ))}
    </div>
  );
}

function EmployeesScreen({ t: time, live }: { t: number; live: boolean }) {
  const { t } = useI18n();
  const e = t.tour.employees;
  const wizardOpen = live && time >= 0.28 && time < 0.86;
  const saved = !live || time >= SAVE_PRESS[1];
  const step = Math.min(6, 1 + NEXT_PRESSES.filter(([, end]) => time >= end).length);
  const name = typed(e.newName, span(time, 0.34, 0.52));
  const rows = [
    ...(saved ? [{ name: e.newName, dept: "", fresh: live }] : []),
    ...e.rows.map((row) => ({ ...row, fresh: false })),
  ];

  return (
    <div className="flex h-full flex-col gap-[0.8em]">
      <div className="flex items-center justify-between">
        <span className="font-bold">{e.title}</span>
        <span data-aim="add" className="rounded-[0.5em] bg-primary-800 px-[0.9em] py-[0.45em] text-[0.85em] font-bold text-white">
          {e.add}
        </span>
      </div>
      <Panel className="flex flex-col divide-y divide-neutral-200 p-0">
        {rows.slice(0, 4).map((row) => (
          <div
            key={row.name}
            className={`flex items-center justify-between px-[1em] py-[0.55em] transition-colors duration-500 ${
              row.fresh ? "bg-success-50" : ""
            }`}
          >
            <span className="font-bold">{row.name}</span>
            <span className="text-[0.85em] text-neutral-600">{row.dept}</span>
          </div>
        ))}
      </Panel>

      {wizardOpen && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary-900/25 p-[1.2em]">
          <Panel className="flex w-[78%] flex-col gap-[0.8em] shadow-raised">
            <div className="flex items-center justify-between">
              <span className="font-bold">{e.wizardTitle}</span>
              <span className="text-[0.8em] text-neutral-600">{e.stepOf(step)}</span>
            </div>
            <div className="flex gap-[0.35em]">
              {Array.from({ length: 6 }, (_, index) => (
                <span
                  key={index}
                  className={`h-[0.35em] flex-1 rounded-full transition-colors duration-300 ${index < step ? "bg-primary-600" : "bg-neutral-200"}`}
                />
              ))}
            </div>
            <div className="flex flex-col gap-[0.3em]">
              <span className="text-[0.8em] font-bold">{e.nameLabel}</span>
              <span data-aim="name" className="rounded-[0.45em] border border-primary-300 px-[0.7em] py-[0.5em]">
                {name}
                <span className="ms-[0.1em] inline-block h-[1em] w-[0.08em] animate-pulse bg-primary-600 align-[-0.12em]" />
              </span>
            </div>
            <span
              data-aim="next"
              className="self-end rounded-[0.5em] bg-primary-800 px-[1.1em] py-[0.45em] text-[0.85em] font-bold text-white"
            >
              {step < 6 ? e.next : e.save}
            </span>
          </Panel>
        </div>
      )}

      {live && saved && (
        <div className="absolute inset-x-0 bottom-[1em] flex justify-center">
          <Badge tone="success">{e.saved}</Badge>
        </div>
      )}
    </div>
  );
}

function FingerprintScreen({ t: time }: { t: number }) {
  const { t } = useI18n();
  const f = t.tour.fingerprint;
  const state = time < 0.28 ? "idle" : time < 0.45 ? "waiting" : time < 0.75 ? "enrolling" : "done";
  const tone = state === "done" ? "success" : state === "idle" ? "neutral" : "warning";
  return (
    <Panel className="flex flex-col gap-[0.9em]">
      <span className="font-bold">{f.title}</span>
      <div className="flex items-center justify-between gap-[0.8em] text-[0.9em]">
        <span className="text-neutral-600">{f.device}</span>
        <span className="font-bold">{f.employee}</span>
      </div>
      <div className="flex items-center justify-between gap-[0.8em]">
        <span data-aim="start" className="rounded-[0.5em] bg-primary-800 px-[1em] py-[0.45em] text-[0.85em] font-bold text-white">
          {f.start}
        </span>
        <span data-aim="status" className="text-[0.85em]">
          <Badge tone={tone}>{f[state]}</Badge>
        </span>
      </div>
      <div className="h-[0.4em] overflow-hidden rounded-full bg-neutral-200">
        <div
          className="h-full rounded-full bg-success-700"
          style={{ width: `${(state === "done" ? 1 : state === "enrolling" ? span(time, 0.45, 0.75) : 0) * 100}%` }}
        />
      </div>
    </Panel>
  );
}

function ClearanceScreen({ t: time }: { t: number }) {
  const { t } = useI18n();
  const c = t.tour.clearance;
  const approved = APPROVALS.filter((moment) => time >= moment).length;
  const final = time >= FINAL_PRESS[1];
  return (
    <Panel className="flex flex-col gap-[0.6em]">
      <div className="flex items-center justify-between gap-[0.8em]">
        <span className="font-bold">{c.title}</span>
        {final && <Badge tone="success">{c.complete}</Badge>}
      </div>
      <div data-aim="progress" className="flex items-center gap-[0.8em] text-[0.85em] text-neutral-600">
        <div className="h-[0.4em] flex-1 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-success-700 transition-[width] duration-500" style={{ width: `${(approved / 4) * 100}%` }} />
        </div>
        {c.progress(approved)}
      </div>
      <div className="flex flex-col divide-y divide-neutral-200">
        {c.departments.map((department, index) => (
          <div key={department} className="flex items-center justify-between py-[0.4em] text-[0.9em]">
            <span>{department}</span>
            <Badge tone={index < approved ? "success" : "warning"}>{index < approved ? c.approved : c.pending}</Badge>
          </div>
        ))}
        <div className="flex items-center justify-between py-[0.4em] text-[0.9em]">
          <span className="font-bold">{c.hr}</span>
          {final ? (
            <Badge tone="success">{c.approved}</Badge>
          ) : approved < 4 ? (
            <Badge tone="neutral">{c.locked}</Badge>
          ) : (
            <span data-aim="final" className="rounded-[0.5em] bg-primary-800 px-[0.9em] py-[0.35em] text-[0.85em] font-bold text-white">
              {c.finalApprove}
            </span>
          )}
        </div>
      </div>
    </Panel>
  );
}

/** A collaborator-style cursor: a gold pointer carrying a name tag. */
function TourCursor({ left, top, pressed, label }: { left: number; top: number; pressed: boolean; label: string }) {
  return (
    <span
      className="pointer-events-none absolute z-40 size-0 transition-[left,top] duration-700 ease-[cubic-bezier(0.22,0.8,0.24,1)]"
      style={{ left, top }}
    >
      <span
        className={`absolute -start-[1em] -top-[1em] size-[2em] rounded-full bg-accent-300/50 transition-transform duration-200 ${pressed ? "scale-100" : "scale-0"}`}
      />
      <svg
        viewBox="0 0 24 24"
        className={`absolute -start-[0.15em] -top-[0.15em] size-[1.5em] drop-shadow-[0_0.15em_0.25em_rgb(14_31_43/0.35)] transition-transform duration-150 rtl:-scale-x-100 ${pressed ? "scale-90 rtl:-scale-x-90 rtl:scale-y-90" : ""}`}
        aria-hidden="true"
      >
        <path d="M4.5 3.2l15 6.3-6.5 1.9-2.6 6.4z" fill="var(--color-accent-300)" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="absolute start-[1em] top-[1.1em] rounded-full rounded-ss-[0.2em] bg-primary-700 px-[0.55em] py-[0.15em] text-[0.6em] font-bold whitespace-nowrap text-white shadow-raised">
        {label}
      </span>
    </span>
  );
}
