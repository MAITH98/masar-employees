// Desktop monitor frame: thin dark bezel, 16:10 screen, neck and foot below.
// Sized by its container's width; the screen is a container-query context.
import type { ReactNode } from "react";

export function MonitorMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="w-full rounded-[0.9rem] bg-neutral-900 p-[0.9%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.1)]">
        <div className="@container relative aspect-[16/10] overflow-hidden rounded-[0.45rem] bg-neutral-50">{children}</div>
      </div>
      <div aria-hidden="true" className="h-[5cqw] max-h-12 w-[9%] bg-gradient-to-b from-neutral-800 to-neutral-900" />
      <div aria-hidden="true" className="h-2 w-[34%] rounded-full bg-neutral-900" />
    </div>
  );
}
