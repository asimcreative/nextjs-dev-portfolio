import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** Consistent spacing and heading for every page section. */
export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-fg">{eyebrow}</p>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-lg text-muted text-pretty">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
