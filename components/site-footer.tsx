import { Logo } from '@/components/logo';
import { SupportEmail } from '@/components/support-email';
import { DOCS_URL, GOOGLE_PLAY_URL, SUPPORT_EMAIL } from '@/lib/site';

const PRODUCT_LINKS = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#studio', label: 'Try the reading line' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/support', label: 'Support' },
];

const LEGAL_LINKS = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/delete-account', label: 'Account Deletion' },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="shell grid gap-10 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] md:gap-12">
        <div>
          <Logo tone="dark" />
          <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-paper/65">
            The Android teleprompter built around three moves — prepare, position, perform. Your
            words. Your camera. Your flow.
          </p>
          {GOOGLE_PLAY_URL ? (
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-mint transition-colors hover:border-paper/35 focus-visible:outline-mint"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              Get it on Google Play
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              Google Play · Coming soon
            </p>
          )}
        </div>

        <nav aria-label="Product" className="flex flex-col items-start gap-3">
          <h2 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-paper/50">
            Product
          </h2>
          {PRODUCT_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md text-sm font-bold text-paper/75 transition-colors hover:text-mint focus-visible:outline-mint"
            >
              {link.label}
            </a>
          ))}
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md text-sm font-bold text-paper/75 transition-colors hover:text-mint focus-visible:outline-mint"
          >
            Docs
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <nav aria-label="Legal and account" className="flex flex-col items-start gap-3">
          <h2 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-paper/50">
            Legal &amp; account
          </h2>
          {LEGAL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md text-sm font-bold text-paper/75 transition-colors hover:text-mint focus-visible:outline-mint"
            >
              {link.label}
            </a>
          ))}
          <p className="pt-2 text-xs leading-relaxed text-paper/60">
            {SUPPORT_EMAIL ? (
              <>
                Support: <SupportEmail tone="dark" className="text-xs" />
              </>
            ) : (
              <>
                Questions?{' '}
                <a
                  href="/support#contact"
                  className="font-bold text-mint underline decoration-amber decoration-2 underline-offset-4 hover:text-paper"
                >
                  Visit the Support page
                </a>
              </>
            )}
          </p>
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
