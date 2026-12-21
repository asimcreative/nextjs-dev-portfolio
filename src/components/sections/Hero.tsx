import type { HeroContent, SiteConfig } from '@/lib/types';
import { withBasePath } from '@/lib/content-helpers';
import { Icon } from '../Icon';
import { RoleRotator } from '../RoleRotator';

export function Hero({ hero, site }: { hero: HeroContent; site: SiteConfig }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-70" />
      <div className="grid items-center gap-14 px-page pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-28">
        <div>
          {site.availability.open ? (
            <p
              data-reveal
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3.5 py-1.5 text-sm text-muted backdrop-blur"
            >
              <span className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>
              <span className="truncate">
                {site.availability.text} · {site.location}
              </span>
            </p>
          ) : null}

          <h1 id="hero-title" data-reveal className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {hero.greeting}
            <span className="mt-3 block text-[0.62em] leading-tight font-semibold text-muted sm:text-[0.6em]">
              I’m a <RoleRotator roles={hero.roles} />
            </span>
          </h1>

          <p data-reveal style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className="mt-6 max-w-xl text-lg text-muted text-pretty">
            {hero.intro}
          </p>

          <div data-reveal style={{ '--reveal-delay': '140ms' } as React.CSSProperties} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={withBasePath(hero.primaryCta.href)}
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent shadow-[0_12px_32px_-12px] shadow-accent/70 transition hover:brightness-110"
            >
              {hero.primaryCta.label}
              <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={withBasePath(hero.secondaryCta.href)}
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 font-semibold transition hover:border-accent"
            >
              {hero.secondaryCta.label}
            </a>
            {site.resumeUrl ? (
              <a href={withBasePath(site.resumeUrl)} className="inline-flex items-center gap-2 px-2 py-3 font-semibold text-muted hover:text-fg" download>
                <Icon name="download" className="size-4" /> Résumé
              </a>
            ) : null}
          </div>

          <ul data-reveal style={{ '--reveal-delay': '200ms' } as React.CSSProperties} className="mt-8 flex items-center gap-2" aria-label="Social profiles">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-grid size-10 place-items-center rounded-xl text-muted transition hover:bg-surface-2 hover:text-fg"
                >
                  <Icon name={s.icon} title={s.label} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <CodeCard site={site} roles={hero.roles} />
      </div>

      <div className="px-page pb-6">
        <dl className="grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {hero.stats.map((stat, i) => (
            <div key={stat.label} data-reveal style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties} className="flex items-baseline gap-3 sm:block">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="text-gradient">{stat.value}</span>
              </dd>
              <dd aria-hidden="true" className="text-sm text-muted sm:mt-1">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A decorative editor window that renders a few content fields as code. */
function CodeCard({ site, roles }: { site: SiteConfig; roles: string[] }) {
  const str = (v: string) => <span className="text-[#f1b46b]">&apos;{v}&apos;</span>;
  return (
    <div data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties} aria-hidden="true" className="relative hidden lg:block">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-bright/25 via-transparent to-brand-deep/25 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07100e] font-mono text-[13px] leading-relaxed text-[#cfe3dc] shadow-card">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-[#7f958e]">developer.ts</span>
        </div>
        <pre className="overflow-hidden p-5">
          <code>
            <span className="text-[#c792ea]">const</span> <span className="text-[#82aaff]">developer</span> = {'{'}
            {'\n'}  name: {str(site.name)},
            {'\n'}  role: {str(site.role)},
            {'\n'}  location: {str(site.location)},
            {'\n'}  focus: [
            {roles.slice(0, 3).map((r) => (
              <span key={r}>
                {'\n'}    {str(r)},
              </span>
            ))}
            {'\n'}  ],
            {'\n'}  available: <span className="text-[#00dca0]">{String(site.availability.open)}</span>,
            {'\n'}{'}'};
            {'\n\n'}
            <span className="text-[#7f958e]">{'// Let’s build something great.'}</span>
          </code>
        </pre>
      </div>
    </div>
  );
}
