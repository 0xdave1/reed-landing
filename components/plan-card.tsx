import { Check } from 'lucide-react';
import { FREE_PLAN_FEATURES, PRO_PLAN_FEATURES } from '@/lib/site';

type PlanId = 'free' | 'pro';

const PLAN_COPY: Record<
  PlanId,
  {
    name: string;
    price: string;
    cadence: string;
    badge: string;
    summary: string;
    features: readonly string[];
  }
> = {
  free: {
    name: 'Free',
    price: '₦0',
    cadence: 'forever',
    badge: 'Free plan',
    summary: 'For shorter takes and light use of the floating overlay.',
    features: FREE_PLAN_FEATURES,
  },
  pro: {
    name: 'REED Pro',
    price: '₦3,000',
    cadence: 'per month',
    badge: 'Proposed launch pricing',
    summary: 'For creators who read over other camera apps every day.',
    features: PRO_PLAN_FEATURES,
  },
};

export function PlanCard({ plan }: { plan: PlanId }) {
  const planCopy = PLAN_COPY[plan];
  const isPro = plan === 'pro';

  return (
    <article
      aria-labelledby={`plan-${plan}-title`}
      className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8 ${
        isPro ? 'bg-forest text-paper' : 'border border-line bg-paper-bright text-ink'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3
          id={`plan-${plan}-title`}
          className={`text-[1.25rem] font-extrabold tracking-[-0.03em] ${
            isPro ? 'text-paper' : 'text-ink'
          }`}
        >
          {planCopy.name}
        </h3>
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.13em] ${
            isPro ? 'bg-amber text-forest-deep' : 'bg-ink/[0.06] text-ink-soft'
          }`}
        >
          {planCopy.badge}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span
          className={`display text-[clamp(2.9rem,7vw,3.65rem)] ${
            isPro ? 'text-paper' : 'text-ink'
          }`}
        >
          {planCopy.price}
        </span>
        <span
          className={`text-sm font-bold ${isPro ? 'text-paper/65' : 'text-ink-muted'}`}
        >
          {planCopy.cadence}
        </span>
      </div>

      {isPro ? (
        <p className="mt-2 text-sm font-bold text-mint">or ₦25,000 billed yearly</p>
      ) : null}

      <p
        className={`mt-4 max-w-sm text-pretty text-sm leading-relaxed ${
          isPro ? 'text-paper/75' : 'text-ink-soft'
        }`}
      >
        {planCopy.summary}
      </p>

      <ul role="list" className="mt-6 flex flex-col gap-3">
        {planCopy.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-relaxed">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                isPro ? 'bg-paper/10 text-mint' : 'bg-forest/[0.07] text-forest'
              }`}
              aria-hidden="true"
            >
              <Check size={12} strokeWidth={3} />
            </span>
            <span className={isPro ? 'text-paper/85' : 'text-ink-soft'}>{feature}</span>
          </li>
        ))}
      </ul>

      <div
        className={`mt-8 border-t pt-5 text-xs font-semibold leading-relaxed ${
          isPro ? 'border-paper/12 text-paper/65' : 'border-line text-ink-muted'
        }`}
      >
        {isPro
          ? 'Not yet available for purchase. Google Play Billing will be configured before subscriptions launch.'
          : 'Included with REED on Android at launch. No Pro subscription is needed for the core tools.'}
      </div>
    </article>
  );
}
