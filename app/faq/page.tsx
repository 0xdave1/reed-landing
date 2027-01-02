import type { Metadata } from 'next';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { GOOGLE_PLAY_URL } from '@/lib/site';

type FaqLink = { href: string; label: string; external?: boolean };

type FaqItem = {
  id: string;
  question: string;
  answer: string;
  links?: FaqLink[];
};

type FaqGroup = {
  id: string;
  title: string;
  eyebrow: string;
  items: FaqItem[];
};

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    eyebrow: 'Launch & setup',
    items: [
      {
        id: 'what-is-reed',
        question: 'What is REED?',
        answer:
          'REED is an Android teleprompter built around three moves: prepare your script, position the pace and display, then perform on camera. It can scroll your script inside Reading Studio, float over another camera app, or record with Camera Studio.',
      },
      {
        id: 'availability',
        question: 'Is REED available on Google Play yet?',
        answer: GOOGLE_PLAY_URL
          ? 'Yes. REED is available on Google Play for Android. The Apple App Store version has not been released.'
          : 'Not yet. REED is coming soon to Google Play, and the install button will appear here when the listing is live. REED has not been released on the Apple App Store.',
        links: GOOGLE_PLAY_URL
          ? [{ href: GOOGLE_PLAY_URL, label: 'Open Google Play', external: true }]
          : undefined,
      },
      {
        id: 'iphone',
        question: 'Does REED have an iPhone app?',
        answer:
          'No. REED is being released on Android first. An App Store version is not yet released.',
      },
      {
        id: 'account-required',
        question: 'Do I need a REED account?',
        answer:
          'No. The current Android release works without an account or sign-in, and your scripts and settings are kept on your device. If cloud features are added later, this answer and our Privacy Policy will be updated before they launch.',
        links: [{ href: '/privacy-policy', label: 'Read the Privacy Policy' }],
      },
      {
        id: 'cannot-log-in',
        question: 'What should I do if I cannot log in?',
        answer:
          'You do not need to log in to use the current Android release of REED — it opens to your local script library, and there is no REED username or password. Make sure you have the version installed from Google Play, close and reopen the app, and contact support if a screen still asks you to sign in.',
        links: [{ href: '/support', label: 'Get support' }],
      },
    ],
  },
  {
    id: 'using-reed',
    title: 'Using REED',
    eyebrow: 'Scripts, scrolling & recording',
    items: [
      {
        id: 'floating-teleprompter',
        question: 'How does the floating teleprompter work?',
        answer:
          'REED’s floating teleprompter appears above other apps using Android’s “Display over other apps” permission. Open the camera app you already use, float REED’s script over it, then drag the window near the lens, resize or collapse it, adjust opacity, and pause mid-take.',
        links: [{ href: '/support#floating-overlay', label: 'Floating overlay troubleshooting' }],
      },
      {
        id: 'scrolling-speed',
        question: 'How do I change how fast the script scrolls?',
        answer:
          'Set the reading speed between 40 and 240 words per minute from the Teleprompter setup screen. The default is 145 wpm. REED also shows an estimated read time for your script based on your chosen pace.',
      },
      {
        id: 'manual-scrolling',
        question: 'Can I scroll manually?',
        answer:
          'Yes. Pause the automatic scroll, then drag the script by hand in Reading Studio or Camera Studio to hold a line or move ahead. Resume the automatic scroll whenever you are ready.',
      },
      {
        id: 'pause-resume',
        question: 'Can I pause and resume mid-script?',
        answer:
          'Yes. Pause the scroll at any point and resume from the same place. When reading-position memory is turned on, REED also remembers where you stopped so you can pick up again next time.',
      },
      {
        id: 'countdown',
        question: 'Is there a countdown before the scroll starts?',
        answer:
          'Yes. Choose no countdown, or give yourself 3, 5, or 10 seconds to settle before the script starts moving.',
      },
      {
        id: 'camera-studio',
        question: 'Can I record inside REED?',
        answer:
          'Yes. Camera Studio uses your camera and microphone to record while the script sits near the lens. After recording, you can review the take, retake it, or save it to your gallery.',
      },
      {
        id: 'import-scripts',
        question: 'Can I import existing scripts?',
        answer:
          'You can paste text from your clipboard into the REED editor, type a new script from scratch, or import a plain-text file up to 2 MB from your device using the script library’s import control. REED can also export any script as a .txt file.',
      },
      {
        id: 'storage',
        question: 'Where are my scripts and recordings stored?',
        answer:
          'Scripts and settings are stored locally on your Android device. Camera Studio writes the take to temporary app storage for review; a recording is saved to your gallery only when you choose to save it. The current release does not upload scripts or recordings to REED servers. Android’s own device backup may include app data if you have backup enabled on your device.',
        links: [{ href: '/privacy-policy', label: 'How REED handles data' }],
      },
      {
        id: 'offline',
        question: 'Does REED work offline?',
        answer:
          'Yes. Core writing, scrolling and Camera Studio features work without an internet connection in the current release. Google Play purchases and any future cloud features will need a connection.',
      },
      {
        id: 'permissions',
        question: 'Which permissions does REED ask for?',
        answer:
          'Camera and microphone are used only when you use Camera Studio. “Display over other apps” is used for the floating teleprompter, and notifications identify the active overlay. REED also opens Android’s file picker when you import or export a script or save a video. The current release does not request internet access.',
      },
    ],
  },
  {
    id: 'plans-billing',
    title: 'Plans & billing',
    eyebrow: 'Free plan, Pro & Google Play',
    items: [
      {
        id: 'cost',
        question: 'How much does REED cost?',
        answer:
          'At launch, the Free plan will be ₦0 and includes the core teleprompter and Camera Studio tools plus 15 minutes of floating teleprompter usage per calendar month. REED Pro is proposed at ₦3,000 per month or ₦25,000 per year for unlimited floating teleprompter usage while entitled. REED Pro is not yet available for purchase; final prices and taxes will be shown in Google Play.',
        links: [{ href: '/pricing', label: 'Compare plans' }],
      },
      {
        id: 'billing',
        question: 'How will REED Pro be billed?',
        answer:
          'After launch, subscriptions will be billed by Google Play and renew automatically until cancelled. The plans are proposed at ₦3,000 per month or ₦25,000 per year. Prices, currency and taxes displayed by Google Play at checkout will be the ones that apply.',
      },
      {
        id: 'free-trial',
        question: 'Is there a free trial?',
        answer:
          'No. REED starts with a Free plan, and there is no free trial or lifetime purchase planned for Pro. When Pro launches, Google Play will show the billing terms before you subscribe.',
      },
      {
        id: 'cancel',
        question: 'How do I cancel or manage a subscription?',
        answer:
          'Google Play manages subscriptions. To cancel, open the Google Play Store app, tap your Profile icon, then Payments & subscriptions → Subscriptions, select REED and tap Cancel. You can also use the Google Play subscriptions page. Cancelling stops future renewals, and Pro access continues through the end of the paid billing period unless Google Play states otherwise. Cancelling or deleting a REED account does not cancel a Google Play subscription.',
        links: [
          {
            href: 'https://play.google.com/store/account/subscriptions',
            label: 'Open Google Play subscriptions',
            external: true,
          },
        ],
      },
      {
        id: 'restore-purchase',
        question: 'How can I restore a purchase?',
        answer:
          'Subscriptions are not on sale yet. Once Google Play Billing is live, check that the Play Store app is signed in with the Google account you used to subscribe, then reopen REED so it can refresh your entitlement. If Pro still does not appear, contact support with your Google Play order ID — never send full card details.',
        links: [{ href: '/support#billing-help', label: 'Billing help' }],
      },
      {
        id: 'refunds',
        question: 'How do refunds work?',
        answer:
          'Google Play processes payments and refund requests under its own policies. If you cannot resolve a request through Google Play, contact support with the Google Play order ID. Refunds are not guaranteed.',
        links: [{ href: '/support', label: 'Contact support' }],
      },
    ],
  },
  {
    id: 'privacy-account',
    title: 'Privacy & account',
    eyebrow: 'Your data & deletion',
    items: [
      {
        id: 'data',
        question: 'What data does REED collect?',
        answer:
          'The current Android app does not require an account and does not send your scripts, recordings or videos to REED. Scripts, settings and recordings stay on your device. Our website’s hosting provider may process standard request logs, such as IP address and browser information, to deliver and secure the site. The Privacy Policy explains the full picture, including your choices and how to request deletion.',
        links: [{ href: '/privacy-policy', label: 'Read the Privacy Policy' }],
      },
      {
        id: 'delete-account',
        question: 'How do I delete my account or data?',
        answer:
          'The current Android release does not create a REED account or store a cloud backup. You can remove scripts on the device with Settings → Delete all scripts, delete saved recordings from your gallery, and clear app storage or uninstall REED. For an account or cloud data request, use our Account Deletion page. Deleting REED data does not cancel a Google Play subscription.',
        links: [{ href: '/delete-account', label: 'Account deletion' }],
      },
      {
        id: 'contact',
        question: 'How do I contact support?',
        answer:
          'Visit the Support page for troubleshooting steps and the current contact option. Support contact details are being finalized before launch.',
        links: [{ href: '/support', label: 'Go to Support' }],
      },
    ],
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  ),
};

export const metadata: Metadata = pageMetadata({
  title: 'FAQ',
  description:
    'Answers about REED: Google Play availability, floating teleprompter, scrolling speed, manual scroll, Camera Studio, script storage, pricing, billing and account deletion.',
  path: '/faq',
  socialTitle: 'REED FAQ — Questions, answered.',
});

function AnswerLinks({ links }: { links?: FaqLink[] }) {
  if (!links?.length) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm font-extrabold text-forest underline decoration-amber decoration-2 underline-offset-4 hover:decoration-forest"
        >
          {link.label}
          {link.external ? (
            <span className="sr-only"> (opens in a new tab)</span>
          ) : (
            <ArrowUpRight size={14} aria-hidden="true" />
          )}
        </a>
      ))}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          label="FAQ"
          title={
            <>
              <span className="block">Questions,</span>
              <span className="serif-accent mt-1 block text-forest">answered.</span>
            </>
          }
          intro="Everything you might want to know before you press record — from how the floating teleprompter behaves to what happens to your scripts after the take. If your question is not here, support is one tap away."
        />

        <div className="shell grid gap-10 py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <aside className="min-w-0">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <nav aria-label="FAQ topics" className="hidden lg:block">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">
                  Jump to
                </p>
                <ul className="mt-4 flex flex-col gap-3 border-l border-line pl-4">
                  {FAQ_GROUPS.map((group) => (
                    <li key={group.id}>
                      <a
                        href={`#${group.id}`}
                        className="block rounded-md text-sm font-bold leading-snug text-ink-soft transition-colors hover:text-forest"
                      >
                        {group.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="rounded-2xl bg-forest p-5 text-paper">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-mint">
                  Still stuck?
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/75">
                  Step-by-step fixes for permissions, overlay behaviour and missing takes live on
                  the Support page.
                </p>
                <a
                  href="/support"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-mint focus-visible:outline-mint"
                >
                  <span className="border-b border-mint/30 pb-0.5">Visit Support</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl">
            {FAQ_GROUPS.map((group, groupIndex) => (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className={`scroll-mt-28 ${groupIndex > 0 ? 'mt-14 border-t border-line pt-12' : ''}`}
              >
                <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-ink-muted">
                  {group.eyebrow}
                </p>
                <h2
                  id={`${group.id}-title`}
                  className="mt-2.5 text-balance text-[1.8rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.1rem]"
                >
                  {group.title}
                </h2>

                <div className="mt-6 border-t border-line">
                  {group.items.map((item, itemIndex) => (
                    <details
                      key={item.id}
                      id={item.id}
                      open={groupIndex === 0 && itemIndex === 0}
                      className="group scroll-mt-28 border-b border-line"
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                        <span className="text-pretty text-[1.02rem] font-extrabold leading-snug tracking-[-0.02em] text-ink sm:text-[1.08rem]">
                          {item.question}
                        </span>
                        <span
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-paper-bright text-forest transition-colors group-open:border-forest group-open:bg-forest group-open:text-paper"
                          aria-hidden="true"
                        >
                          <Plus size={15} className="group-open:hidden" />
                          <Minus size={15} className="hidden group-open:block" />
                        </span>
                      </summary>
                      <div className="pb-6 pr-8 sm:pr-12">
                        <p className="text-pretty text-[15px] leading-relaxed text-ink-soft">
                          {item.answer}
                        </p>
                        <AnswerLinks links={item.links} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
