import type { SiteConfig } from '@/lib/types';
import { TEMPLATE_CREDIT } from '@/lib/site';
import { Icon } from './Icon';

export function Footer({ site }: { site: SiteConfig }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <ul className="flex items-center gap-1" aria-label="Social profiles">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-grid size-9 place-items-center rounded-lg hover:bg-surface-2 hover:text-fg">
                <Icon name={s.icon} title={s.label} className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>
        <p>
          Built by{' '}
          <a href={TEMPLATE_CREDIT.href} className="font-medium text-fg underline-offset-4 hover:text-accent-fg hover:underline">
            {TEMPLATE_CREDIT.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
