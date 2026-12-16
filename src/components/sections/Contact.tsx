import type { ContactContent, SiteConfig } from '@/lib/types';
import { mailtoHref } from '@/lib/content-helpers';
import { CopyEmailButton } from '../CopyEmailButton';
import { Icon } from '../Icon';

export function Contact({ contact, site }: { contact: ContactContent; site: SiteConfig }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] border border-line-strong bg-surface px-6 py-14 text-center shadow-card sm:px-12 sm:py-20"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_50%_0%,var(--bg-glow),transparent_70%)]" />
          <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-fg">Contact</p>
          <h2 id="contact-title" className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            {contact.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted text-pretty">{contact.text}</p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={mailtoHref(site.email, contact.subject)}
              className="inline-flex max-w-full items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-on-accent shadow-[0_12px_32px_-12px] shadow-accent/70 transition hover:brightness-110"
            >
              <Icon name="mail" className="size-5 shrink-0" />
              <span className="truncate">{site.email}</span>
            </a>
            <CopyEmailButton email={site.email} />
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Social profiles">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-fg"
                >
                  <Icon name={s.icon} className="size-4" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
