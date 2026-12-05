// The entry composition shared by /dashboard, /login, /register and
// /forgot-password (Nafith logic), on the home page's grid: the same outer
// gutter and content box as the header/footer, words or form in 5 of 12
// columns on the start side, the phone showcase in 7 on the end side.
import type { ReactNode } from "react";
import { PhoneShowcase } from "./PhoneShowcase";

type EntrySplitProps = {
  children: ReactNode;
  /** Forms keep phones focused on the fields: the showcase shows from lg up. */
  showcaseOnMobile?: boolean;
};

export function EntrySplit({ children, showcaseOnMobile = true }: EntrySplitProps) {
  return (
    <section className="flex w-full flex-1 px-6 md:px-9">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 py-8 lg:grid-cols-12 lg:gap-x-10 desk:py-4">
        <div className="w-full lg:col-span-5">{children}</div>
        <div className={`lg:col-span-7 ${showcaseOnMobile ? "" : "max-lg:hidden"}`}>
          <PhoneShowcase />
        </div>
      </div>
    </section>
  );
}
