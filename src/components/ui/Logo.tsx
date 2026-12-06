// Masar logo: the Omani Silk Road as the employee's journey — a road with three
// milestones winding up into a ribbon of silk, the goal, crowned by an
// eight-pointed Omani star. Generated in ChatGPT (Nahj tech project); original
// in design/logo-silk-road-chatgpt-original.png.
//
// Two files: masar-logo.png for dark surfaces (pale sand road) and
// masar-logo-on-light.png for light surfaces (road deepened so it stays visible).
type Surface = "dark" | "light";

const SRC: Record<Surface, string> = {
  dark: "/brand/masar-logo.png",
  light: "/brand/masar-logo-on-light.png",
};

export function LogoMark({ className = "size-10", surface = "light" }: { className?: string; surface?: Surface }) {
  return <img src={SRC[surface]} alt="" aria-hidden="true" width={512} height={512} decoding="async" className={`shrink-0 object-contain ${className}`} />;
}

type LogoProps = { name: string; tagline?: string; tone?: "dark" | "light"; className?: string };

/** `tone` is the text colour: "light" text sits on a dark surface. */
export function Logo({ name, tagline, tone = "dark", className = "" }: LogoProps) {
  const light = tone === "light";
  return (
    <span className={`flex min-w-0 items-center gap-2 sm:gap-3 ${className}`}>
      <LogoMark surface={light ? "dark" : "light"} className="size-9 sm:size-11" />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-lg font-bold whitespace-nowrap max-[359px]:text-base sm:text-xl ${light ? "text-white" : "text-primary-900"}`}>{name}</span>
        {tagline && (
          <span className={`text-xs whitespace-nowrap max-sm:hidden ${light ? "text-primary-200" : "text-neutral-600"}`}>{tagline}</span>
        )}
      </span>
    </span>
  );
}
