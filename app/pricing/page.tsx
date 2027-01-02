import type { Metadata } from 'next';
import { ArrowRight, Info } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { PlanCard } from '@/components/plan-card';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { PRICING_NOTES, PRICING_STATUS, PRICING_TABLE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing',
  description:
    'REED pricing at a glance: a Free plan with core teleprompter tools and 15 minutes of floating use per month, plus REED Pro proposed at ₦3,000/month or ₦25,000/year for unlimited floating teleprompter use. Pro is not yet available for purchase.',
  path: '/pricing',
  socialTitle: 'REED Pricing — Free to start. Pro when you float.',
});

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          label="Pricing"
          title={
            <>
              <span className="block">Simple pricing.</span>
              <span className="serif-accent mt-1 block text-forest">Built for your pace.</span>
            </>
          }
          intro="Start free with every core teleprompter and camera tool. Choose Pro only when you want unlimited floating teleprompter time over other camera apps."
        >
          <div className="mt-7 inline-flex max-w-2xl items-start gap-3 rounded-2xl border border-amber/50 bg-amber/10 px-4 py-3 text-sm leading-relaxed text-ink-soft">
            <Info size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
            <p>
              <strong className="font-extrabold text-ink">Proposed pricing — not yet on sale.</strong>{' '}
              REED Pro is not yet available for purchase and Google Play Billing is not configured.
              Final prices, taxes and availability will be confirmed in Google Play at launch.
            </p>
          </div>
        </PageHero>

        <section aria-label="REED plans" className="shell py-12 sm:py-16">
          <div className="grid items-stretch gap-5 lg:grid-cols-2">
            <PlanCard plan="free" />
            <PlanCard plan="pro" />
          </div>

          <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-line bg-paper-bright p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
              <strong className="font-extrabold text-ink">Status:</strong> {PRICING_STATUS} There
              is no free trial and no lifetime purchase.
            </p>
            <a href="/faq#plans-billing" className="btn btn--outline shrink-0">
              Billing questions
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          aria-labelledby="comparison-title"
          className="border-t border-line bg-paper-deep py-16 sm:py-20"
        >
          <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
            <div className="min-w-0">
              <p className="section-label">Compare plans</p>
              <h2
                id="comparison-title"
                className="display mt-5 text-[clamp(2.25rem,6vw,3.45rem)] text-ink"
              >
                <span className="block">The tools stay free.</span>
                <span className="serif-accent mt-1 block text-forest">The overlay is the upgrade.</span>
              </h2>
              <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-ink-soft">
                Writing, autosave, speed control, manual scroll, pause and resume, countdown and
                Camera Studio are part of Free. Pro adds unlimited time with the floating
                teleprompter while your subscription is entitled.
              </p>
            </div>

            <div className="min-w-0">
              <p className="mb-2 text-xs font-semibold text-ink-muted lg:hidden" aria-hidden="true">
                Swipe the table sideways to compare Free and Pro.
              </p>
              <div
                role="region"
                aria-label="Plan comparison table"
                tabIndex={0}
                className="overflow-x-auto rounded-[1.75rem] border border-line bg-paper-bright"
              >
              <table className="w-full min-w-[38rem] border-collapse text-left">
                <caption className="sr-only">
                  Comparison of included features in the REED Free and REED Pro plans
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink-muted sm:px-6"
                    >
                      Feature
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink-muted sm:px-6"
                    >
                      Free · ₦0
                    </th>
                    <th
                      scope="col"
                      className="bg-forest px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em] text-mint sm:px-6"
                    >
                      REED Pro · proposed
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_TABLE.map((row) => (
                    <tr key={row.feature} className="border-b border-line last:border-b-0">
                      <th
                        scope="row"
                        className="px-5 py-4 text-sm font-bold leading-snug text-ink sm:px-6"
                      >
                        {row.feature}
                      </th>
                      <td className="px-5 py-4 text-sm leading-relaxed text-ink-soft sm:px-6">
                        {row.free}
                      </td>
                      <td className="bg-forest/[0.045] px-5 py-4 text-sm font-bold leading-relaxed text-forest sm:px-6">
                        {row.pro}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="notes-title" className="shell py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
            <div className="min-w-0">
              <p className="section-label">Before you subscribe</p>
              <h2
                id="notes-title"
                className="display mt-5 text-[clamp(2.25rem,6vw,3.45rem)] text-ink"
              >
                <span className="block">Plain terms.</span>
                <span className="serif-accent mt-1 block text-forest">No surprises.</span>
              </h2>
            </div>

            <div className="min-w-0 rounded-[1.75rem] border border-line bg-paper-bright p-6 sm:p-8">
              <ul role="list" className="flex flex-col gap-0">
                {PRICING_NOTES.map((note, index) => (
                  <li
                    key={note}
                    className={`flex gap-4 text-sm leading-relaxed text-ink-soft ${
                      index > 0 ? 'border-t border-line py-4' : 'pb-4'
                    }`}
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
                <a href="/faq#plans-billing" className="btn btn--primary">
                  Read billing FAQs
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="/support#billing-help" className="btn btn--outline">
                  Billing support
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
