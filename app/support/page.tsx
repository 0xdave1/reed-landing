import type { Metadata } from 'next';
import { ArrowUpRight, Info, Mail } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SupportEmail } from '@/components/support-email';
import { pageMetadata } from '@/lib/seo';
import { SUPPORT_EMAIL } from '@/lib/site';

type SupportTopic = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps?: string[];
  bullets?: string[];
  note?: string;
  links?: { href: string; label: string; external?: boolean }[];
};

const TOPICS: SupportTopic[] = [
  {
    id: 'floating-overlay',
    navLabel: 'Floating overlay',
    eyebrow: 'Floating teleprompter',
    title: 'The overlay will not appear or keeps disappearing.',
    intro:
      'The floating script relies on Android’s “Display over other apps” permission and a foreground service. Check these in order.',
    steps: [
      'Open REED, go to Teleprompter setup and choose the floating overlay option.',
      'If the overlay screen shows that permission is missing, tap Open Android Settings. Find REED in the list and turn on “Display over other apps” (some devices call it “Appear on top” or “Draw over other apps”).',
      'Return to REED and start the overlay again. Open the camera app you normally use — the script window should sit above it.',
      'Drag the overlay handle to move the script beside your lens. Resize it or collapse it to a compact pill if it covers your record button.',
      'If it still stops on its own, open Android Settings → Apps → REED → Battery and choose Unrestricted (wording varies by device), then start the overlay again.',
    ],
    note: 'While the overlay is running, Android shows a notification for REED. That notification is how the system tracks the active floating window — keep REED running while you record.',
  },
  {
    id: 'camera-permission',
    navLabel: 'Camera permission',
    eyebrow: 'Camera Studio',
    title: 'Camera Studio cannot open or the preview is blank.',
    intro:
      'Camera Studio needs permission to use the camera, and the microphone too if you want sound in the take.',
    steps: [
      'Open Android Settings → Apps → REED → Permissions. Set Camera to Allow. If you want audio in recordings, set Microphone to Allow as well.',
      'Return to REED and open Camera Studio again. Give the preview a moment to start.',
      'If the preview stays blank, close other camera apps or video calls, then reopen REED.',
      'Still stuck? Restart your phone and try once more. If Camera Studio only fails after an Android update, check for a REED update on Google Play.',
    ],
    note: 'Camera Studio is the only part of REED that uses the camera or microphone. Reading Studio and the floating overlay do not need either permission.',
  },
  {
    id: 'recording-save',
    navLabel: 'Recordings & saving',
    eyebrow: 'Recordings',
    title: 'A take failed, or I cannot find it in my gallery.',
    intro:
      'A recording is kept in temporary app storage while you review it. It reaches your gallery only after you choose to save it.',
    steps: [
      'Make sure your device has free storage before you record. A take needs room for the temporary recording and the saved copy.',
      'Start and stop recording from Camera Studio, then wait for the Review screen to open and the take to finish processing.',
      'Watch the take, then tap Save. If the take was not right, choose Retake instead. A take you discard or leave without saving is not kept.',
      'Look for saved videos in your gallery app or in the Movies/REED folder in device storage.',
    ],
    note: 'If recording stops with an error, close other camera apps, check storage space and try one more take. If it fails again, send us your device model and the error message you saw.',
  },
  {
    id: 'scripts-library',
    navLabel: 'Scripts & library',
    eyebrow: 'Scripts',
    title: 'A script is missing, or I need to move one to a new phone.',
    intro:
      'REED keeps your script library on this device. Nothing is synced to a cloud account in the current release.',
    steps: [
      'From the home screen open your script library and check your recent scripts and saved scripts.',
      'To add text from another app, copy it, open the REED editor and use the Paste button. You can also import a plain-text file up to 2 MB from your device using the script library’s import control.',
      'To keep a backup, open the script in the editor and use the download control to export it as a .txt file.',
      'Remember that reinstalling REED, clearing Android’s app storage, or choosing Settings → Delete all scripts removes the local copies. To move devices, export a .txt file first, then import it into REED on the new phone.',
    ],
    note: 'Imported and exported files are read or saved only when you choose them through Android’s file picker. Android’s own device backup may copy app data if you have backup turned on; REED does not operate that backup.',
    links: [{ href: '/faq#storage', label: 'Read where scripts are stored' }],
  },
  {
    id: 'pace-display',
    navLabel: 'Pace & display',
    eyebrow: 'Reading flow',
    title: 'The script feels too fast, too slow, or hard to read.',
    intro:
      'Most reading problems come down to pace, countdown and display settings. Teleprompter setup keeps them on one screen.',
    bullets: [
      'Slow down: lower the pace from 145 wpm in steps of 5–10 until the scroll matches how you naturally speak. REED supports 40–240 wpm.',
      'Need a moment? Pause the scroll, then resume when you are ready. Reading-position memory can bring you back to the same paragraph next time.',
      'Feeling rushed at the start? Add a 3, 5 or 10 second countdown so the script does not move while you settle.',
      'Struggling to read the text? Adjust font size, weight, alignment, line spacing, reading width and text colour. Choose the reading amber or soft mint if pure white is too sharp.',
      'Recording through a glass rig? Turn on horizontal mirroring so the script reads correctly in the reflection.',
    ],
    note: 'You can also pause the automatic scroll and drag the script by hand in Reading Studio or Camera Studio when you want to hold a single line.',
  },
  {
    id: 'billing-help',
    navLabel: 'Billing & Pro',
    eyebrow: 'Google Play billing',
    title: 'Subscriptions, cancellations and missing Pro access.',
    intro:
      'REED Pro is not on sale yet. When Google Play Billing is live, Google Play will handle the purchase, renewal and cancellation — here is how those will work.',
    steps: [
      'Use the Google Play Store app signed in with the same Google account you used to subscribe, and install or update REED from that listing.',
      'Check Google Play → Profile → Payments & subscriptions → Subscriptions to see whether REED Pro is active.',
      'Reopen REED after purchase or after reinstalling so it can refresh your Pro entitlement. If Pro still does not appear, keep your Google Play order ID nearby.',
      'To cancel, use the Subscriptions page in Google Play. Cancelling stops future renewals, and access continues until the end of the paid billing period unless Google Play states otherwise.',
    ],
    links: [
      {
        href: 'https://play.google.com/store/account/subscriptions',
        label: 'Open Google Play subscriptions',
        external: true,
      },
      { href: '/pricing', label: 'See proposed pricing' },
    ],
    note: 'Cancelling or deleting a REED account never cancels a Google Play subscription. Never send us your Google password or full card details.',
  },
  {
    id: 'sign-in',
    navLabel: 'Sign-in & access',
    eyebrow: 'Sign-in & accounts',
    title: 'There is no REED login in the current release.',
    intro:
      'The Android App opens directly to your local script library. You do not create a username, password or PIN, so there is no REED login to recover.',
    bullets: [
      'If REED opens to your scripts, you are already in — there is nothing to sign in to.',
      'Install or update REED from Google Play so you are using the official release. If a screen inside REED asks for a REED username or password, take a screenshot, close the app and contact support before entering anything.',
      'Never enter your Google account password into a REED screen. Google Play sign-in is handled by Google Play, not by REED.',
      'If REED adds accounts or cloud sync later, sign-in and account recovery guidance will be published here and in the FAQ before that feature is enabled.',
    ],
    links: [{ href: '/faq#cannot-log-in', label: 'Read the sign-in FAQ answer' }],
  },
  {
    id: 'account-data',
    navLabel: 'Account & data',
    eyebrow: 'Account & data',
    title: 'Deleting scripts, recordings or account data.',
    intro:
      'The current Android release does not create a REED account. Your scripts and settings live on your device, so you can remove most data directly.',
    bullets: [
      'Delete every script inside REED: open Settings and choose Delete all scripts, then confirm.',
      'Delete individual scripts from your script library if you only want to remove some of them.',
      'Delete saved takes from your gallery app, including the Movies/REED folder.',
      'Clear the rest of the app’s local data from Android Settings → Apps → REED → Storage → Clear storage, or uninstall REED. Android device backups may keep a copy until they expire or you remove them in your device backup settings.',
    ],
    note: 'If a REED account or cloud backup is added, you will be able to request deletion through our Account Deletion page. It explains exactly what is removed and what cannot be removed, such as Google Play purchase records.',
    links: [{ href: '/delete-account', label: 'Go to Account Deletion' }],
  },
];

export const metadata: Metadata = pageMetadata({
  title: 'Support',
  description:
    'REED support: fix floating overlay permission issues, Camera Studio camera access, missing recordings, scripts and local backups, reading pace, Google Play billing, and account or data deletion.',
  path: '/support',
  socialTitle: 'REED Support — A hand when the take fights back.',
});

export default function SupportPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          label="Support"
          title={
            <>
              <span className="block">A hand when</span>
              <span className="serif-accent mt-1 block text-forest">the take fights back.</span>
            </>
          }
          intro="Start with the problem that sounds most like yours. Most overlay, camera and recording snags come down to one Android permission or one storage step. If none of these help, contact details are at the bottom."
        >
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn--primary">
              Jump to contact
            </a>
            <a href="/faq" className="btn btn--outline">
              Read the FAQ
            </a>
          </div>
        </PageHero>

        <div className="shell grid gap-10 py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <aside className="min-w-0">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <nav aria-label="Support topics" className="hidden lg:block">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">
                  Support topics
                </p>
                <ul className="mt-4 flex flex-col gap-3 border-l border-line pl-4">
                  {TOPICS.map((topic) => (
                    <li key={topic.id}>
                      <a
                        href={`#${topic.id}`}
                        className="block rounded-md text-sm font-bold leading-snug text-ink-soft transition-colors hover:text-forest"
                      >
                        {topic.navLabel}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#contact"
                      className="block rounded-md text-sm font-bold leading-snug text-forest transition-colors hover:text-ink"
                    >
                      Contact support
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="rounded-2xl border border-line bg-paper-bright p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-ink-muted">
                  Before you write
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  Note your phone model, Android version and what you were doing when the issue
                  happened. It helps us find the cause faster.
                </p>
              </div>
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl">
            <div className="flex flex-col gap-12 sm:gap-14">
              {TOPICS.map((topic) => (
                <section
                  key={topic.id}
                  id={topic.id}
                  aria-labelledby={`${topic.id}-title`}
                  className="scroll-mt-28 border-b border-line pb-12 last:border-b-0 last:pb-0 sm:pb-14"
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-ink-muted">
                    {topic.eyebrow}
                  </p>
                  <h2
                    id={`${topic.id}-title`}
                    className="mt-2.5 text-balance text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2rem]"
                  >
                    {topic.title}
                  </h2>
                  <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                    {topic.intro}
                  </p>

                  {topic.steps ? (
                    <ol className="mt-6 flex flex-col gap-4">
                      {topic.steps.map((step, index) => (
                        <li key={step} className="flex gap-3.5 text-[15px] leading-relaxed text-ink-soft">
                          <span
                            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-extrabold text-paper"
                            aria-hidden="true"
                          >
                            {index + 1}
                          </span>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  {topic.bullets ? (
                    <ul className="mt-6 flex flex-col gap-3.5">
                      {topic.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                          <span
                            className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {topic.note ? (
                    <div className="mt-6 flex gap-3 rounded-2xl border border-line bg-paper-bright p-4 sm:p-5">
                      <Info size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-ink-soft">{topic.note}</p>
                    </div>
                  ) : null}

                  {topic.links?.length ? (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {topic.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-md text-sm font-extrabold text-forest underline decoration-amber decoration-2 underline-offset-4 hover:decoration-forest"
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
                  ) : null}
                </section>
              ))}
            </div>

            <section
              id="contact"
              aria-labelledby="contact-title"
              className="mt-14 scroll-mt-28 overflow-hidden rounded-[2rem] bg-forest text-paper sm:mt-16"
            >
              <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 lg:p-10">
                <div className="min-w-0">
                  <p className="section-label section-label--light">Contact</p>
                  <h2
                    id="contact-title"
                    className="display mt-5 text-[clamp(2.1rem,6.5vw,3rem)] text-paper"
                  >
                    <span className="block">Still stuck?</span>
                    <span className="serif-accent mt-1 block text-mint">Tell us what happened.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-paper/75">
                    {SUPPORT_EMAIL
                      ? 'Send us the short version: what you expected, what happened instead, and any error message you saw. We will reply as soon as we can.'
                      : 'Email support is opening soon. Until it does, the guides above cover the most common fixes — start there if your take is waiting.'}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-2xl border border-paper/12 bg-paper/[0.06] p-5 sm:p-6">
                  <div>
                    <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-mint">
                      <Mail size={15} aria-hidden="true" />
                      Email support
                    </p>
                    {SUPPORT_EMAIL ? (
                      <p className="mt-3 text-base leading-relaxed text-paper/80">
                        <SupportEmail tone="dark" />
                      </p>
                    ) : (
                      <p className="mt-3 text-base leading-relaxed text-paper/80">
                        We do not publish a support email address yet. It will appear here as soon
                        as the support mailbox is ready.
                      </p>
                    )}
                    <p className="mt-4 text-xs leading-relaxed text-paper/65">
                      Include your phone model, Android version, REED version and steps to
                      reproduce the issue. A screenshot or short screen recording helps if the
                      problem is visual.
                    </p>
                  </div>

                  <div className="border-t border-paper/12 pt-4">
                    <p className="text-xs font-bold leading-relaxed text-paper/70">
                      Please do not email script contents, your Google password or full payment
                      card details. For billing, send only your Google Play order ID.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
