import Image from 'next/image';
import type { AboutContent } from '@/lib/types';
import { withBasePath } from '@/lib/content-helpers';
import { Icon } from '../Icon';
import { Section } from '../Section';

export function About({ about }: { about: AboutContent }) {
  return (
    <Section id="about" eyebrow="About" title={about.heading}>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <div data-reveal className="relative mx-auto w-[calc(100%-1.5rem)] max-w-sm lg:mx-0">
          <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-brand-bright/40 to-brand-deep/10" />
          <Image
            src={withBasePath(about.avatar)}
            alt={about.avatarAlt}
            width={640}
            height={720}
            className="relative aspect-[8/9] w-full rounded-[1.6rem] border border-line object-cover"
            priority={false}
          />
        </div>
        <div className="xl:grid xl:grid-cols-2 xl:items-start xl:gap-10">
          <div className="space-y-5 text-lg text-muted text-pretty">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-reveal style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}>
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 xl:mt-0 xl:grid-cols-1">
            {about.highlights.map((h, i) => (
              <li
                key={h}
                data-reveal
                style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}
                className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4"
              >
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-fg">
                  <Icon name="check" className="size-4" />
                </span>
                <span className="font-medium">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
