import type { ReactNode } from "react";

export function SectionHeading({
  title,
  subtitle,
  right,
  center = false,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  right?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-3 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div className={center ? 'max-w-3xl' : ''}>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <div className={`mt-3 max-w-2xl text-slate-600 sm:text-lg ${center ? 'mx-auto' : ''}`}>
            {subtitle}
          </div>
        ) : null}
      </div>
      {right && !center ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

