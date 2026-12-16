'use client';

import { useSyncExternalStore } from 'react';
import { Icon } from './Icon';

export const THEME_STORAGE_KEY = 'theme';

type Theme = 'light' | 'dark';

/**
 * Runs in <head> before first paint: picks the saved theme, or the system
 * preference, and marks the document as JS-enabled for scroll reveals.
 */
export const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.setAttribute('data-theme',t)}catch(e){}})()`;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
// The server does not know the visitor's theme; the button label settles after hydration.
const getServerTheme = (): Theme => 'dark';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies to this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`inline-grid size-10 place-items-center rounded-xl border border-line-strong bg-surface text-fg transition hover:border-accent ${className}`}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="size-[18px]" />
    </button>
  );
}
