// Small hand-drawn SVG/HTML charts for the dashboard (no chart library).
// Marks are thin, values are always readable as text too, and every chart has
// an accessible name that states its numbers.
import { useId, useState } from "react";

/** Single-series trend line with a soft area and an end dot. `surface` is the
 *  colour behind it (the end dot's ring), for use on the warm-ink card. */
export function Sparkline({
  values,
  label,
  color = "var(--color-chart-1)",
  surface = "white",
  className = "",
}: {
  values: number[];
  label: string;
  color?: string;
  surface?: string;
  className?: string;
}) {
  const id = useId();
  const w = 120;
  const h = 40;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const x = (i: number) => (i / (values.length - 1)) * (w - 8) + 4;
  const y = (v: number) => h - 6 - ((v - min) / (max - min || 1)) * (h - 14);
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  const last = values.length - 1;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className={`overflow-visible rtl:-scale-x-100 ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${x(last)},${h} L${x(0)},${h} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(values[last])} r="4" fill={color} stroke={surface} strokeWidth="2" />
    </svg>
  );
}

/** Progress ring with the percentage in the middle. */
export function MiniRing({ value, label, color = "var(--color-chart-1)", size = "size-14" }: { value: number; label: string; color?: string; size?: string }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div role="img" aria-label={label} className={`relative shrink-0 ${size}`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(14 31 43 / 0.07)" strokeWidth="11" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ink-900 tabular-nums" dir="ltr">
        {Math.round(value * 100)}%
      </span>
    </div>
  );
}

/** Column chart, one series, in the brand style: pale sea-blue columns and the
 *  highest in sail gold. Each column shows its value on hover or focus. */
export function ColumnChart({ data, label, tip }: { data: { label: string; value: number }[]; label: string; tip: (value: number) => string }) {
  const max = Math.max(...data.map((d) => d.value));
  const top = Math.ceil(max / 5) * 5;
  const peak = data.findIndex((d) => d.value === max);
  return (
    <figure className="flex min-h-40 flex-1 flex-col gap-2 pt-5 desk:min-h-24">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative flex min-h-0 flex-1">
        {/* hairline grid: 0, half, top */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between">
          {[top, top / 2, 0].map((tick) => (
            <div key={tick} className="flex items-center gap-2">
              <span className="w-5 text-[11px] text-neutral-500 tabular-nums" dir="ltr">
                {tick}
              </span>
              <span className="h-px flex-1 bg-neutral-900/[0.06]" />
            </div>
          ))}
        </div>
        <ul className="relative ms-7 flex flex-1 items-end justify-around gap-2">
          {data.map((d, i) => (
            <li
              key={d.label}
              tabIndex={0}
              aria-label={`${d.label}: ${tip(d.value)}`}
              className="group relative flex h-full flex-1 items-end justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ink-900/40"
            >
              <span
                className={`w-full max-w-6 rounded-t-[4px] transition-[filter,height] duration-500 group-hover:brightness-110 ${i === peak ? "bg-accent-500" : "bg-primary-200"}`}
                style={{ height: `${(d.value / top) * 100}%` }}
              />
              <span
                aria-hidden="true"
                className={`absolute -translate-y-2 rounded-full bg-ink-900 px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white tabular-nums shadow-md transition-opacity ${
                  i === peak ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
                style={{ bottom: `${(d.value / top) * 100}%` }}
              >
                {d.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="ms-7 flex justify-around gap-2">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center text-xs text-neutral-500">
            {d.label}
          </span>
        ))}
      </div>
    </figure>
  );
}

const SERIES = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)"];

/** Donut with a legend that carries the values; hovering a slice or a legend row focuses it. */
export function Donut({ data, label, totalLabel }: { data: { name: string; value: number }[]; label: string; totalLabel: string }) {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const r = 38;
  const c = 2 * Math.PI * r;
  const gap = 2.2; // the surface gap between slices
  const lengths = data.map((d) => (d.value / total) * c);
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((sum, l) => sum + l, 0));
  const shown = active === null ? null : data[active];

  return (
    <figure className="flex flex-1 flex-col items-center justify-center gap-4 sm:flex-row lg:flex-col desk:min-h-0">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative size-36 shrink-0 desk:size-[clamp(7rem,24dvh,12rem)]">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          {data.map((d, i) => {
            const dash = `${Math.max(lengths[i] - gap, 0)} ${c}`;
            return (
              <circle
                key={d.name}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={SERIES[i]}
                strokeWidth={active === i ? 15 : 12}
                strokeDasharray={dash}
                strokeDashoffset={-starts[i]}
                opacity={active === null || active === i ? 1 : 0.35}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                className="transition-[opacity,stroke-width] duration-200"
              />
            );
          })}
        </svg>
        <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-ink-900 tabular-nums">{shown ? shown.value : total}</span>
          <span className="max-w-[6rem] truncate text-center text-xs text-neutral-500">{shown ? shown.name : totalLabel}</span>
        </div>
      </div>
      <ul className="grid w-full grid-cols-1 gap-1">
        {data.map((d, i) => (
          <li
            key={d.name}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            className={`flex items-center gap-2 rounded-xl px-2 py-1 text-sm transition-colors ${active === i ? "bg-white/80" : ""}`}
          >
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ background: SERIES[i] }} />
            <span className="flex-1 truncate text-ink-600">{d.name}</span>
            <span className="font-bold text-ink-900 tabular-nums">{d.value}</span>
            <span className="w-9 text-end text-xs text-neutral-500 tabular-nums" dir="ltr">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Segmented progress: one segment per step, filled for each step done. */
export function StepBar({ done, steps, label }: { done: number; steps: string[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex gap-0.5">
      {steps.map((step, i) => (
        <span
          key={step}
          title={step}
          className={`h-2 flex-1 first:rounded-s-full last:rounded-e-full ${i < done ? "bg-success-500" : "bg-neutral-900/[0.08]"}`}
        />
      ))}
    </div>
  );
}
