import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/support', label: 'Support' },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="shell flex min-h-[55vh] flex-col justify-center py-20 sm:py-28">
        <p className="section-label">404 · Not found</p>
        <h1 className="display mt-5 max-w-3xl text-[clamp(2.8rem,9vw,5.2rem)] text-ink">
          <span className="block">This page missed</span>
          <span className="serif-accent mt-1 block text-forest">its cue.</span>
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
          The page you were looking for is not here. Head back to the script — or try one of these.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={index === 0 ? 'btn btn--primary' : 'btn btn--outline'}
            >
              {link.label}
            </a>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
