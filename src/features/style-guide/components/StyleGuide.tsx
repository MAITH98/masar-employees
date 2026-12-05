// View: living style guide. Reads every value from the @theme tokens in src/index.css.
import { useState, type ReactNode } from "react";
import BlurText from "@/components/reactbits/BlurText";
import CountUp from "@/components/reactbits/CountUp";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { PasswordField, TextField } from "@/components/ui/TextField";
import type { Dictionary } from "@/lib/i18n/ar";
import { useI18n } from "@/lib/i18n/I18nProvider";

const FULL_SCALE = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const scales = (t: Dictionary["styleGuide"]) => [
  { name: "neutral", label: t.scales.neutral, steps: FULL_SCALE },
  { name: "primary", label: t.scales.primary, steps: FULL_SCALE },
  { name: "accent", label: t.scales.accent, steps: [100, 300, 500, 700] },
];
const SYSTEM = ["success", "warning", "error"];
const SPACING = [4, 8, 12, 16, 24, 32, 40, 60, 80];
const RADII = ["control", "card", "panel"] as const;

const readVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

function Swatch({ token }: { token: string }) {
  // CSS variables are static after load, so reading them once is enough.
  const [hex] = useState(() => readVar(`--color-${token}`));
  const [dark] = useState(() => readVar("--color-neutral-900"));
  const onWhite = contrast(hex, "#ffffff");
  const onDark = contrast(hex, dark);
  const useWhite = onWhite >= onDark;
  const ratio = Math.max(onWhite, onDark);

  return (
    <li className="flex flex-col gap-2">
      <div
        className="flex h-16 items-end justify-between rounded-card px-3 py-2 text-sm font-bold"
        style={{ background: `var(--color-${token})`, color: useWhite ? "#ffffff" : dark }}
      >
        <span>Aa</span>
        <span dir="ltr">{ratio.toFixed(1)}</span>
      </div>
      <div className="flex flex-col text-sm" dir="ltr">
        <span className="text-end font-bold text-neutral-900">{token}</span>
        <span className="text-end text-neutral-600 uppercase">{hex}</span>
      </div>
    </li>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-8 border-t border-neutral-200 pt-12">
      <h2 id={id} className="text-2xl md:text-[32px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-xl">{title}</h3>
      {children}
    </div>
  );
}

const swatchGrid = "grid grid-cols-2 gap-4 sm:grid-cols-5";

export function StyleGuide() {
  const { t: dict } = useI18n();
  const t = dict.styleGuide;
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12 md:px-8 lg:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-[32px] md:text-5xl">{t.title}</h1>
        <p className="max-w-[60ch] text-lg text-neutral-600">{t.lead}</p>
      </header>

      <Section id="sg-colors" title={t.colors}>
        {scales(t).map((scale) => (
          <Group key={scale.name} title={scale.label}>
            <ul className={swatchGrid}>
              {scale.steps.map((step) => (
                <Swatch key={step} token={`${scale.name}-${step}`} />
              ))}
            </ul>
          </Group>
        ))}

        <Group title={t.scales.system}>
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-9">
            {SYSTEM.flatMap((name) => [50, 500, 700].map((step) => <Swatch key={`${name}-${step}`} token={`${name}-${step}`} />))}
          </ul>
        </Group>

        <div className="grid gap-8 md:grid-cols-2">
          <Group title={t.textColors}>
            <ul className="flex flex-col gap-2 rounded-card border border-neutral-200 bg-white p-6">
              {t.textRoles.map((role) => (
                <li key={role.token} style={{ color: `var(--color-${role.token})` }} className="font-bold">
                  {role.label}
                </li>
              ))}
            </ul>
          </Group>

          <Group title={t.ratio}>
            <div className="flex h-16 overflow-hidden rounded-card border border-neutral-200 text-sm font-bold">
              <div className="flex basis-[60%] items-center justify-center bg-neutral-100 text-neutral-600">60%</div>
              <div className="flex basis-[30%] items-center justify-center bg-primary-900 text-white">30%</div>
              <div className="flex basis-[10%] items-center justify-center bg-accent-500 text-primary-900">10%</div>
            </div>
            <ol className="grid grid-cols-3 text-sm text-neutral-600">
              {t.ratioParts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ol>
          </Group>
        </div>
      </Section>

      <Section id="sg-type" title={t.typography}>
        <ul className="flex flex-col gap-6">
          {[
            { tag: "H1", spec: "48 / 32 · 700", className: "text-[32px] font-bold leading-[1.25] md:text-5xl" },
            { tag: "H2", spec: "32 / 24 · 700", className: "text-2xl font-bold leading-[1.25] md:text-[32px]" },
            { tag: "H3", spec: "20 · 700", className: "text-xl font-bold leading-[1.25]" },
          ].map((row) => (
            <li key={row.tag} className="grid items-baseline gap-2 md:grid-cols-[120px_1fr]">
              <span className="text-sm text-neutral-600" dir="ltr">
                {row.tag} · {row.spec}
              </span>
              <p className={row.className}>{t.typeSample}</p>
            </li>
          ))}
          <li className="grid items-baseline gap-2 md:grid-cols-[120px_1fr]">
            <span className="text-sm text-neutral-600" dir="ltr">
              Body · 16 · 400
            </span>
            <p className="max-w-[60ch]">{t.bodySample}</p>
          </li>
          <li className="grid items-baseline gap-2 md:grid-cols-[120px_1fr]">
            <span className="text-sm text-neutral-600" dir="ltr">
              Small · 14 · 400
            </span>
            <p className="text-sm text-neutral-600">{t.sampleHelper}</p>
          </li>
        </ul>
      </Section>

      <Section id="sg-spacing" title={t.spacing}>
        <ul className="flex flex-col gap-3">
          {SPACING.map((px) => (
            <li key={px} className="flex items-center gap-4">
              <span className="w-10 text-sm text-neutral-600" dir="ltr">
                {px}
              </span>
              <span className="h-4 rounded-sm bg-primary-200" style={{ width: px }} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="sg-radius" title={t.radius}>
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {RADII.map((name) => (
            <li key={name} className="flex flex-col gap-2">
              <div
                className="h-24 border-2 border-primary-600 bg-primary-50"
                style={{ borderRadius: `var(--radius-${name})` }}
                aria-hidden="true"
              />
              <span className="text-sm text-neutral-600">{t.radiusNames[name]}</span>
            </li>
          ))}
          <li className="flex flex-col gap-2">
            <div className="h-24 rounded-card bg-white shadow-raised" aria-hidden="true" />
            <span className="text-sm text-neutral-600">{t.shadow}</span>
          </li>
        </ul>
      </Section>

      <Section id="sg-components" title={t.components}>
        <Group title={t.buttons}>
          <div className="flex flex-wrap items-center gap-3">
            <Button>{t.variants.primary}</Button>
            <Button variant="secondary">{t.variants.secondary}</Button>
            <Button variant="ghost">{t.variants.ghost}</Button>
            <Button disabled>{t.variants.disabled}</Button>
            <Button size="lg">{t.variants.large}</Button>
          </div>
        </Group>

        <Group title={t.fields}>
          <div className="grid gap-6 md:grid-cols-2">
            <TextField label={t.sampleLabel} name="sg-civil" inputMode="numeric" required helper={t.sampleHelper} />
            <TextField label={t.sampleLabel} name="sg-civil-error" inputMode="numeric" required defaultValue="12ab" error={t.sampleError} />
            <PasswordField label={dict.auth.password} name="sg-password" showLabel={dict.auth.showPassword} hideLabel={dict.auth.hidePassword} />
            <div className="flex items-end">
              <Checkbox label={dict.auth.login.remember} name="sg-remember" />
            </div>
          </div>
        </Group>

        <Group title={t.alerts}>
          <div className="flex flex-col gap-3">
            <Alert tone="success">{t.alertSamples.success}</Alert>
            <Alert tone="error">{t.alertSamples.error}</Alert>
            <Alert tone="info">{t.alertSamples.info}</Alert>
          </div>
        </Group>

        <Group title={t.badges}>
          <div className="flex flex-wrap gap-3">
            <Badge tone="success">{t.badgeSamples.success}</Badge>
            <Badge tone="warning">{t.badgeSamples.warning}</Badge>
            <Badge tone="error">{t.badgeSamples.error}</Badge>
            <Badge tone="neutral">{t.badgeSamples.neutral}</Badge>
          </div>
        </Group>

        <Group title={t.motion}>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="flex flex-col gap-2">
              <span className="text-sm text-neutral-600" dir="ltr">BlurText</span>
              <p className="text-2xl font-bold">
                <BlurText text={t.typeSample} animateBy="words" />
              </p>
            </Card>
            <Card className="flex flex-col gap-2">
              <span className="text-sm text-neutral-600" dir="ltr">CountUp</span>
              <p className="flex items-baseline gap-2 text-primary-700">
                <CountUp to={250} duration={1.5} className="text-5xl leading-none font-bold" />
                <span className="font-bold">{t.countLabel}</span>
              </p>
            </Card>
            <Card className="flex flex-col gap-2">
              <span className="text-sm text-neutral-600" dir="ltr">SpotlightCard</span>
              <p className="text-xl font-bold">{t.cardTitle}</p>
              <p className="text-neutral-600">{t.cardBody}</p>
            </Card>
          </div>
        </Group>
      </Section>
    </div>
  );
}
