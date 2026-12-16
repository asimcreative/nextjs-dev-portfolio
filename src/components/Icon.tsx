import type { SVGProps } from 'react';
import type { IconName } from '@/lib/types';

/**
 * A tiny inline icon set, so the template ships without an icon library.
 * Stroke icons use currentColor; brand marks are simple filled glyphs.
 */

type UiIconName =
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'quote'
  | 'map-pin'
  | 'download'
  | 'copy';

export type AnyIconName = IconName | UiIconName;

const STROKE: Partial<Record<AnyIconName, string>> = {
  mail: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11ZM3.5 6.5 12 13l8.5-6.5',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z',
  code: 'm8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  rocket:
    'M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2M14 4.5c2.6-1.3 5-1.5 6.5-1.5 0 1.5-.2 3.9-1.5 6.5-1.6 3.1-5.3 6.3-8 8l-4-4c1.7-2.7 4.9-6.4 7-9ZM9.5 10.5 6 10l-2.5 2.5 4 1M13.5 14.5l.5 3.5-2.5 2.5-1-4M15.5 8.5h.01',
  palette:
    'M12 21a9 9 0 1 1 9-9c0 2.5-2 3.5-3.5 3.5H15a2 2 0 0 0-1.5 3.3c.4.5.5 1 .5 1.2 0 .6-.9 1-2 1ZM7.5 11h.01M10 7h.01M15 7.5h.01',
  gauge: 'M12 14 16 9M3.5 17a9 9 0 1 1 17 0M12 14h.01',
  shield: 'M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6L12 3ZM9 12l2 2 4-4',
  sun: 'M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  'arrow-up-right': 'M7 17 17 7M8 7h9v9',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  'map-pin': 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  copy: 'M9 9h10v11H9zM5 15V5a1 1 0 0 1 1-1h9',
};

const FILLED: Partial<Record<AnyIconName, string>> = {
  github:
    'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21H9V9Z',
  x: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47Z',
  dribbble:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.6 4.6a8.4 8.4 0 0 1 1.8 5.2c-2.6-.5-5-.5-7.1-.1l-.8-1.8c2.4-1 4.5-2.1 6.1-3.3ZM12 3.6c2 0 3.9.7 5.4 1.9-1.4 1.1-3.4 2.1-5.6 3-1.1-2-2.3-3.7-3.4-4.5.9-.3 2-.4 3.6-.4ZM6.8 5.4c1.1.7 2.3 2.4 3.4 4.4-2.6.8-5.4 1.2-7.9 1.2a8.4 8.4 0 0 1 4.5-5.6ZM3.6 12.6c2.9 0 6-.5 7.3-1l.7 1.6c-3.2 1.1-5.8 3.2-7 5.6a8.4 8.4 0 0 1-1-6.2Zm3 7.1c1-2.2 3.4-4.3 6.5-5.3.9 2.4 1.5 4.9 1.7 6.8a8.4 8.4 0 0 1-8.2-1.5Zm9.7.6c-.3-1.9-.8-4.2-1.6-6.4 1.9-.3 4-.2 6.3.2a8.4 8.4 0 0 1-4.7 6.2Z',
  youtube:
    'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z',
  quote:
    'M9.6 6C6.4 7.4 4.5 10 4.5 13.6V18h5.4v-5.4H7.3c0-2 1.1-3.6 3.1-4.6L9.6 6Zm9 0c-3.2 1.4-5.1 4-5.1 7.6V18h5.4v-5.4h-2.6c0-2 1.1-3.6 3.1-4.6L18.6 6Z',
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: AnyIconName;
  /** Accessible label. Leave out for decorative icons. */
  title?: string;
}

export function Icon({ name, title, className = 'size-5', ...rest }: IconProps) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true as const };
  const filled = FILLED[name];

  if (filled) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} focusable="false" {...a11y} {...rest}>
        <path d={filled} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      focusable="false"
      {...a11y}
      {...rest}
    >
      <path d={STROKE[name] ?? ''} />
    </svg>
  );
}
