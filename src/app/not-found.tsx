import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-accent-fg">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">This page wandered off.</h1>
        <p className="mt-4 text-lg text-muted">The link may be broken, or the page may have moved.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent transition hover:brightness-110"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
