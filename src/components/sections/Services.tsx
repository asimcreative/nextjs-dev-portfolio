import type { Service } from '@/lib/types';
import { Icon } from '../Icon';
import { Section } from '../Section';

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null;
  return (
    <Section id="services" eyebrow="Services" title="How I can help" description="Flexible engagements, from a two-week sprint to a long-term partnership.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/60"
          >
            <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
            <span className="grid size-11 place-items-center rounded-xl bg-accent/12 text-accent-fg">
              <Icon name={s.icon} className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-muted text-pretty">{s.description}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent-fg" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
