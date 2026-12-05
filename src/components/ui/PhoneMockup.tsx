// Phone frame with a Dynamic Island, sized by its container (width) at a
// 9:19.5 screen. The screen is a container-query context, so content inside can
// size itself in `cqw`/`em` and stay proportional.
import type { ReactNode } from "react";

export function PhoneMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[13%/6%] bg-gradient-to-b from-neutral-800 to-neutral-900 p-[3.2%] shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.12),0_40px_70px_-30px_rgb(14_31_43/0.55)] ${className}`}
    >
      <div className="@container relative aspect-[9/19.5] overflow-hidden rounded-[11%/5.2%] bg-neutral-50">
        <span aria-hidden="true" className="absolute top-[1.6%] left-1/2 z-20 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-neutral-900" />
        {children}
      </div>
    </div>
  );
}
