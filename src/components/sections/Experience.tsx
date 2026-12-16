import type { Experience as ExperienceItem } from '@/lib/types';
import { formatDuration, formatYearMonth, sortExperience } from '@/lib/content-helpers';
import { Icon } from '../Icon';
import { Section } from '../Section';

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  const items = sortExperience(experience);
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have made an impact" description="Roles, results and the tech behind them.">
      <ol className="relative ml-3 border-l border-line-strong sm:ml-4">
        {items.map((job, i) => (
          <li key={`${job.company}-${job.start}`} data-reveal className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-1.5 size-4 rounded-full border-4 border-bg ${i === 0 && !job.end ? 'bg-accent shadow-[0_0_0_4px] shadow-accent/25' : 'bg-line-strong'}`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold">
                {job.role}{' '}
                <span className="text-muted">
                  at{' '}
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="text-accent-fg underline-offset-4 hover:underline">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </span>
              </h3>
              <p className="font-mono text-sm text-muted">
                <time dateTime={job.start}>{formatYearMonth(job.start)}</time>
                {' – '}
                {job.end ? <time dateTime={job.end}>{formatYearMonth(job.end)}</time> : 'Present'}
                {job.end ? <span className="ml-2 opacity-80">· {formatDuration(job.start, job.end)}</span> : null}
              </p>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <Icon name="map-pin" className="size-4" /> {job.location}
            </p>
            <p className="mt-4 text-pretty">{job.summary}</p>
            <ul className="mt-4 space-y-2">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-muted">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-pretty">{h}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {job.tech.map((t) => (
                <li key={t} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
