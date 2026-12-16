import type { Testimonial } from '@/lib/types';
import { initials } from '@/lib/content-helpers';
import { Icon } from '../Icon';
import { Section } from '../Section';

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="Kind words from people I have worked with" className="bg-surface-2/40">
      <ul className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <li key={t.name} data-reveal style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-card">
              <Icon name="quote" className="size-8 text-accent" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-pretty">
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-bright to-brand-deep font-semibold text-on-accent">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-muted">{t.title}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
