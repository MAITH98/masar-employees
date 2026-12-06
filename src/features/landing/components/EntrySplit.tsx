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
  /** One screen on upright phones and tablets: the showcase takes the height left over. */
  fitPhone?: boolean;
};

export function EntrySplit({ children, showcaseOnMobile = true, fitPhone = false }: EntrySplitProps) {
  return (
    <section className={`flex w-full flex-1 px-6 md:px-9 ${fitPhone ? "fitphone:min-h-0" : ""}`}>
      <div
        className={`mx-auto grid w-full max-w-7xl items-center gap-10 py-8 lg:grid-cols-12 lg:gap-x-10 desk:py-4 ${
          fitPhone ? "fitphone:flex fitphone:min-h-0 fitphone:flex-col fitphone:items-stretch fitphone:gap-5 fitphone:py-5" : ""
        }`}
      >
        <div className="w-full lg:col-span-5">{children}</div>
        <div
          className={`lg:col-span-7 ${showcaseOnMobile ? "" : "max-lg:hidden"} ${
            fitPhone ? "fitphone:flex fitphone:min-h-0 fitphone:flex-1 fitphone:items-center fitphone:justify-center fitphone:[container-type:size]" : ""
          }`}
        >
          {/* Fitted: the showcase's width follows the height left over (on phones
              the box is about as tall as it is wide; from sm the phone is narrower). */}
          <PhoneShowcase className={fitPhone ? "fitphone:w-[min(100cqw,calc(100cqh*0.9))] fitphone:py-0 sm:fitphone:w-[min(100cqw,calc(100cqh*1.15))]" : ""} />
        </div>
      </div>
    </section>
  );
}
