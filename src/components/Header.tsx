'use client';

import { useEffect, useRef, useState } from 'react';
import type { Link } from '@/lib/types';
import { withBasePath } from '@/lib/content-helpers';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  name: string;
  logoText: string;
  nav: Link[];
  cta: Link;
}

/** Sticky header with section highlighting and an accessible mobile menu. */
export function Header({ name, logoText, nav, cta }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href).filter((h) => h.startsWith('#')).map((h) => h.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [nav]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? 'border-line bg-bg/80 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <div className="flex h-16 items-center justify-between gap-4 px-page">
        <a href="#top" className="group flex min-w-0 items-center gap-2.5 font-semibold tracking-tight" aria-label={`${name}, back to top`}>
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-bright to-brand-deep font-mono text-sm font-bold text-on-accent shadow-[0_8px_24px_-8px] shadow-accent/60 transition-transform group-hover:-rotate-6">
            {logoText}
          </span>
          <span className="truncate">{name}</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={withBasePath(item.href)}
                  aria-current={active === item.href ? 'location' : undefined}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:text-fg aria-[current=location]:text-accent-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={withBasePath(cta.href)}
            className="hidden rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent transition hover:brightness-110 sm:inline-flex"
          >
            {cta.label}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-grid size-10 place-items-center rounded-xl border border-line-strong bg-surface md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-5" />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line md:hidden">
        <ul className="grid gap-1 px-page py-3">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={withBasePath(item.href)}
                onClick={() => setOpen(false)}
                aria-current={active === item.href ? 'location' : undefined}
                className="block rounded-lg px-3 py-3 font-medium text-fg hover:bg-surface-2 aria-[current=location]:text-accent-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2 sm:hidden">
            <a
              href={withBasePath(cta.href)}
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-accent px-4 py-3 text-center font-semibold text-on-accent"
            >
              {cta.label}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
