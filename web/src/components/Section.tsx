import { ReactNode } from "react";

export function Section({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:rgba(245,240,230,0.18)] bg-[color:rgba(245,240,230,0.06)] px-3 py-1 text-xs tracking-[0.18em] uppercase text-[color:rgba(245,240,230,0.74)]">
            {kicker}
          </div>
          <h2 className="font-display text-2xl md:text-3xl tracking-tight text-[color:var(--paper)]">
            {title}
          </h2>
          <div className="text-sm md:text-base leading-relaxed text-[color:rgba(245,240,230,0.78)]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

