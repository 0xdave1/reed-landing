'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/logo';

const DOCS_URL = 'https://reed-docs.vercel.app';

const NAV_ITEMS = [
  {href: '#how-it-works', label: 'How it works'},
  {href: '#studio', label: 'Try the studio'},
  {href: '#overlay', label: 'Android overlay'},
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-ink-soft transition-colors hover:text-forest"
            >
              {item.label}
            </a>
          ))}
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-ink-soft transition-colors hover:text-forest"
          >
            Docs
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <a
          href="#get-reed"
          className="hidden items-center gap-2 rounded-full border border-forest/15 bg-forest/[0.04] px-3.5 py-2 text-xs font-extrabold tracking-[-0.01em] text-forest transition-colors hover:border-forest/30 hover:bg-forest/[0.08] lg:inline-flex"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
          </span>
          Google Play · Coming soon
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
        <div id="mobile-menu" className="border-t border-ink/10 bg-paper lg:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col py-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-ink/10 text-base font-extrabold tracking-[-0.015em] text-ink"
              >
                {item.label}
                <ArrowUpRight size={17} className="text-ink-muted" aria-hidden="true" />
              </a>
            ))}

            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between border-b border-ink/10 text-base font-extrabold tracking-[-0.015em] text-ink"
            >
              Docs
              <ArrowUpRight size={17} className="text-ink-muted" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <a
              href="#get-reed"
              onClick={() => setOpen(false)}
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-forest px-4 py-4 text-sm font-extrabold text-paper"
            >
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-mint">
                  Launch status
                </span>
                <span className="mt-1 block">Google Play · Coming soon</span>
              </span>
              <ArrowUpRight size={18} className="text-mint" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs font-semibold text-ink-muted">
              App Store — not yet released.
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
