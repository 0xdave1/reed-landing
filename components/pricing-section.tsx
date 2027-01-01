import { ArrowRight } from 'lucide-react';
import { PlanCard } from '@/components/plan-card';
import { PRICING_STATUS } from '@/lib/site';

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-24 border-t border-line bg-paper-deep py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="section-label">Pricing</p>
            <h2
              id="pricing-title"
              className="display mt-5 text-[clamp(2.65rem,8.6vw,4.6rem)] text-ink"
            >
              <span className="block">Free to start.</span>
              <span className="serif-accent mt-1 block text-forest">Pro when you float.</span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-1">
            <p className="text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
              Every core teleprompter and camera tool is available on the Free plan. Upgrade only
              when you want unlimited time with the floating teleprompter over other camera apps.
            </p>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-ink-muted">
              Launch pricing is proposed; subscriptions are not on sale yet.
            </p>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-2">
          <PlanCard plan="free" />
          <PlanCard plan="pro" />
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
            <strong className="font-extrabold text-ink">Status:</strong> {PRICING_STATUS} Pro is
            planned at ₦3,000 per month or ₦25,000 per year. Subscriptions will be billed through
            Google Play, renew automatically unless cancelled, and there is no free trial or
            lifetime purchase.
          </p>
          <a href="/pricing" className="btn btn--outline shrink-0">
            Compare plans
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
