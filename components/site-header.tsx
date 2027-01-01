'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/logo';
import { GOOGLE_PLAY_URL } from '@/lib/site';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/#features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/support', label: 'Support' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  function isCurrent(href: string) {
    if (href === '/') return pathname === '/' && hash === '';
    if (href === '/#features') {
      return pathname === '/' && (hash === '#features' || hash === '#how-it-works');
    }
    return pathname === href;
  }

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-xl">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const current = isCurrent(item.href);

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={`relative rounded-md py-1 text-sm font-bold transition-colors hover:text-forest ${
                  current ? 'text-forest' : 'text-ink-soft'
                }`}
              >
                {item.label}
                {current ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-2 mx-auto h-0.5 w-5 rounded-full bg-amber"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <a
          href={GOOGLE_PLAY_URL ?? '/#get-reed'}
          {...(GOOGLE_PLAY_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="hidden items-center gap-2 rounded-full border border-forest/15 bg-forest/[0.04] px-3.5 py-2 text-xs font-extrabold tracking-[-0.01em] text-forest transition-colors hover:border-forest/30 hover:bg-forest/[0.08] lg:inline-flex"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
          </span>
          {GOOGLE_PLAY_URL ? 'Get it on Google Play' : 'Google Play · Coming soon'}
          {GOOGLE_PLAY_URL ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 text-ink transition-colors hover:bg-ink/[0.04] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col py-3">
            {NAV_ITEMS.map((item) => {
              const current = isCurrent(item.href);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? 'page' : undefined}
                  className="flex min-h-12 items-center justify-between border-b border-line text-base font-extrabold tracking-[-0.015em] text-ink"
                >
                  {item.label}
                  <ArrowUpRight
                    size={17}
                    className={current ? 'text-forest' : 'text-ink-muted'}
                    aria-hidden="true"
                  />
                </a>
              );
            })}

            <a
              href={GOOGLE_PLAY_URL ?? '/#get-reed'}
              onClick={() => setOpen(false)}
              {...(GOOGLE_PLAY_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-forest px-4 py-4 text-sm font-extrabold text-paper"
            >
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-mint">
                  {GOOGLE_PLAY_URL ? 'Download' : 'Launch status'}
                </span>
                <span className="mt-1 block">
                  {GOOGLE_PLAY_URL ? 'Get it on Google Play' : 'Google Play · Coming soon'}
                </span>
              </span>
              <ArrowUpRight size={18} className="text-mint" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs font-semibold text-ink-muted">
              {GOOGLE_PLAY_URL
                ? 'Android. App Store not yet released.'
                : 'Android first. App Store — not yet released.'}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
