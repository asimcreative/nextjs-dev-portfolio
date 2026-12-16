'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1800;

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Types each role, pauses, deletes it and moves on. Screen readers get the
 * full list once instead of a stream of letters; reduced-motion users get a
 * calm swap without the typing effect.
 */
export function RoleRotator({ roles }: { roles: string[] }) {
  const reduced = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => false);
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  const current = roles[index % roles.length] ?? '';

  useEffect(() => {
    if (roles.length < 2) return;

    if (reduced) {
      const id = window.setTimeout(() => {
        setIndex((i) => (i + 1) % roles.length);
        setLength(Number.POSITIVE_INFINITY);
      }, HOLD_MS + 1200);
      return () => window.clearTimeout(id);
    }

    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length >= current.length) delay = HOLD_MS;
    if (deleting && length === 0) delay = 300;

    const id = window.setTimeout(() => {
      if (!deleting && length >= current.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setLength((l) => Math.min(l, current.length) + (deleting ? -1 : 1));
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [current.length, deleting, length, reduced, roles.length]);

  return (
    <span className="inline-flex items-baseline">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="text-gradient whitespace-nowrap">
        {current.slice(0, Math.max(0, length))}
      </span>
      <span aria-hidden="true" className="caret" />
    </span>
  );
}
