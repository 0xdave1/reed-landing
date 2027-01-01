export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://joinreed.vercel.app';

export const SITE_NAME = 'REED';
export const DOCS_URL = 'https://reed-docs.vercel.app';

export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || null;
export const GOOGLE_PLAY_URL = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL?.trim() || null;

export const LAST_UPDATED = 'January 1, 2027';
export const EFFECTIVE_DATE = 'January 1, 2027';
export const LEGAL_ENTITY = 'REED';
export const LEGAL_ADDRESS = 'Abuja, Nigeria';
export const GOVERNING_JURISDICTION = 'the Federal Republic of Nigeria';
export const LIABILITY_CAP = '₦50,000';
export const SUPPORT_RETENTION_PERIOD = '24 months';
export const DELETION_REQUEST_RETENTION_PERIOD = '12 months';

export const PRICING_STATUS =
  'Proposed launch pricing. REED Pro is not yet available for purchase and Google Play Billing is not configured.';

export const FREE_PLAN_FEATURES = [
  'Script library with autosave, word count and read-time estimate',
  'Automatic and manual scrolling, 40–240 wpm',
  'Pause, resume and countdown',
  'In-app Camera Studio with review and save',
  '15 minutes of floating teleprompter usage per calendar month',
] as const;

export const PRO_PLAN_FEATURES = [
  'Everything in the Free plan',
  'Unlimited floating teleprompter usage while your subscription is entitled',
  'Monthly or annual billing through Google Play',
  'Cancel any time in Google Play',
] as const;

export const PRICING_NOTES = [
  'REED Pro is not yet available for purchase. Final prices, taxes and availability will be shown by Google Play when subscriptions launch.',
  'The Free plan includes 15 minutes of floating teleprompter usage per calendar month. All other core teleprompter and Camera Studio features are available without a Pro subscription.',
  'REED Pro unlocks unlimited floating teleprompter usage while the subscription is entitled. A cancelled subscription stays active until the end of the paid billing period unless Google Play states otherwise.',
  'Subscriptions renew automatically unless cancelled in Google Play. There is no free trial and no lifetime purchase.',
  'Prices are shown in Nigerian naira (₦). Google Play may display prices in your local currency with applicable taxes.',
] as const;

export const PRICING_TABLE = [
  {
    feature: 'Script library, autosave and .txt export',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Automatic scrolling at 40–240 wpm',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Manual scroll, pause and resume',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Countdown before the scroll starts',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'In-app Camera Studio, review and save',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Floating teleprompter over other camera apps',
    free: '15 minutes per calendar month',
    pro: 'Unlimited while entitled',
  },
] as const;
