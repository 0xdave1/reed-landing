import type { ReactNode } from 'react';

export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="shell py-12 sm:py-16 lg:py-20">
        <p className="section-label">{label}</p>
        <h1 className="display mt-5 text-[clamp(2.9rem,9.6vw,5.4rem)] text-ink">{title}</h1>
        {intro ? (
          <div className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
            {intro}
          </div>
        ) : null}
        {children}
      </div>
    </header>
  );
}
