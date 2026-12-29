import { Logo } from '@/components/logo';

const DOCS_URL = 'https://reed-docs.vercel.app';

const FOOTER_LINKS: {href: string; label: string; external?: boolean}[] = [
  {href: '#how-it-works', label: 'How it works'},
  {href: '#studio', label: 'Try the studio'},
  {href: '#overlay', label: 'Android overlay'},
  {href: DOCS_URL, label: 'Docs', external: true},
  {href: '#get-reed', label: 'Launch status'},
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="shell flex flex-col gap-8 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Logo tone="dark" />
          <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-paper/60">
            The Android teleprompter that keeps your script beside the camera lens.
          </p>
        </div>

        <nav aria-label="Footer" className="flex max-w-xs flex-wrap gap-x-6 gap-y-3 sm:justify-end">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
              className="rounded-md text-sm font-bold text-paper/70 transition-colors hover:text-mint focus-visible:outline-mint"
            >
              {link.label}
              {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-paper/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs font-medium text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} REED. All rights reserved.</p>
          <p>Android first. App Store not yet released.</p>
        </div>
      </div>
    </footer>
  );
}
