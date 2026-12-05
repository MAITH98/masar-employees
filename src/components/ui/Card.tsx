// Card with a soft spotlight that follows the pointer (React Bits SpotlightCard),
// themed with project tokens. Static for keyboard users and reduced motion.
import type { CSSProperties, ReactNode } from "react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

const tokens = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "var(--color-neutral-200)",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <SpotlightCard
      theme="light"
      spotlightColor="var(--color-primary-500)"
      intensity={0.5}
      flare={false}
      className={className}
      style={tokens}
    >
      {children}
    </SpotlightCard>
  );
}
