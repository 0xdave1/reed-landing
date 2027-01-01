import type { ReactNode } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

type SectionLink = { id: string; title: string };
type RelatedLink = { href: string; label: string };

function SectionLinks({ sections, onNavigate }: { sections: SectionLink[]; onNavigate?: () => void }) {
  return (
    <ol className="flex flex-col gap-2.5">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            onClick={onNavigate}
            className="block rounded-md text-sm font-semibold leading-snug text-ink-soft transition-colors hover:text-forest"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({
  label,
  title,
  intro,
  lastUpdated,
  effectiveDate,
  sections,
  placeholderItems,
  relatedLinks = [],
  children,
}: {
  label: string;
  title: ReactNode;
  intro: ReactNode;
  lastUpdated: string;
  effectiveDate: string;
  sections: SectionLink[];
  placeholderItems: string[];
  relatedLinks?: RelatedLink[];
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero label={label} title={title} intro={intro}>
          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-sm">
            <div className="flex gap-2">
              <dt className="font-extrabold text-ink">Last updated</dt>
              <dd className="font-medium text-ink-muted">{lastUpdated}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-extrabold text-ink">Effective</dt>
              <dd className="font-medium text-ink-muted">{effectiveDate}</dd>
            </div>
          </dl>
        </PageHero>

        <div className="shell grid gap-10 py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <aside className="min-w-0">
            <details className="group rounded-2xl border border-line bg-paper-bright lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-sm font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                On this page
                <ChevronDown
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-ink-muted transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="border-t border-line px-4 py-4">
                <SectionLinks sections={sections} />
              </div>
            </details>

            <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">
                On this page
              </p>
              <div className="mt-4 border-l border-line pl-4">
                <SectionLinks sections={sections} />
              </div>
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl">
            {placeholderItems.length > 0 ? (
              <div
                role="note"
                aria-label="Information required before publication"
                className="mb-10 rounded-2xl border border-amber/45 bg-amber/10 p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <Info size={19} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-extrabold tracking-[-0.015em] text-ink">
                      Draft for Google Play review
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      Items in [brackets] are placeholders that must be confirmed by REED before
                      public release. They are highlighted in the document below.
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {placeholderItems.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 bg-paper-bright px-2.5 py-1 text-xs font-bold text-ink-soft"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : null}

            <article className="legal-prose">{children}</article>

            {relatedLinks.length > 0 ? (
              <nav
                aria-label="Related documents"
                className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8"
              >
                {relatedLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-forest/20 px-4 text-sm font-extrabold text-forest transition-colors hover:border-forest/45 hover:bg-forest/[0.05]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            ) : null}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
