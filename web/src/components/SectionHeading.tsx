import { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs uppercase tracking-[0.22em] text-white/55">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {children ? (
        <p className="max-w-2xl text-base leading-7 text-white/70">
          {children}
        </p>
      ) : null}
    </div>
  );
}

