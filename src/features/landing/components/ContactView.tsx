// View "/contact", in the home style on the same 12-column grid: the title and
// lead in 5 columns on the start side; in 7 columns, the email as the one
// prominent tile (warm ink, the whole tile is a mailto link) and location and
// working days as two quiet tiles. Warm ink, bronze, gold; no blue.
import type { ReactNode } from "react";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { contact } from "@/config/contact";
import { useI18n } from "@/lib/i18n/I18nProvider";

const icon = "size-6";

export function ContactView() {
  const { t } = useI18n();
  const c = t.contact;

  return (
    <section className="flex w-full flex-1 px-6 md:px-9">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 py-8 lg:grid-cols-12 lg:gap-x-10 desk:py-4">
        <div className="flex flex-col items-center gap-6 text-center lg:col-span-5 lg:items-start lg:text-start">
          <DisplayTitle centered lead={c.titleBefore} word={c.titleBrand} />
          <p className="max-w-[40ch] text-lg leading-relaxed text-ink-600">{c.lead}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <li className="sm:col-span-2">
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center justify-between gap-4 rounded-panel bg-ink-900 p-5 text-white sm:gap-6 sm:p-6 shadow-[0_10px_30px_-18px_rgb(28_26_23/0.6)] transition-colors hover:bg-ink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 md:p-8"
            >
              <span className="flex min-w-0 items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-white/10 text-accent-300">
                  <MailIcon />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-sm text-neutral-300">{c.email}</span>
                  <span dir="ltr" className="text-base font-bold [overflow-wrap:anywhere] sm:text-xl md:text-2xl">
                    {contact.email}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-500 text-ink-900">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <ContactItem label={c.location} icon={<PinIcon />}>
            {c.locationValue}
          </ContactItem>
          <ContactItem label={c.hours} icon={<CalendarIcon />}>
            {c.hoursValue}
          </ContactItem>
        </ul>
      </div>
    </section>
  );
}

function ContactItem({ label, icon: glyph, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    // Phones: icon beside the text in a short row; from sm up, icon above the text.
    <li className="flex items-center gap-4 rounded-panel border border-neutral-200 bg-white p-5 sm:flex-col sm:items-start sm:gap-6 sm:p-6 md:p-8">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-neutral-100 text-accent-700">{glyph}</span>
      <span className="flex flex-col gap-1">
        <span className="text-sm text-ink-600">{label}</span>
        <span className="text-lg font-bold text-ink-900">{children}</span>
      </span>
    </li>
  );
}

const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function MailIcon() {
  return (
    <svg {...svgProps} className={icon}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg {...svgProps} className={icon}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg {...svgProps} className={icon}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}
