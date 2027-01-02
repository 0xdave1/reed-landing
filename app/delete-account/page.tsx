import type { Metadata } from 'next';
import { ArrowUpRight, CreditCard, Info } from 'lucide-react';
import { DeletionRequestForm } from '@/components/deletion-request-form';
import { PageHero } from '@/components/page-hero';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Account Deletion',
  description:
    'How to delete your REED account and data. The current Android release stores scripts on your device with no REED account; follow the on-device steps or use the account deletion request interface once the backend is connected.',
  path: '/delete-account',
  socialTitle: 'REED Account Deletion',
});

export default function DeleteAccountPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          label="Account & data"
          title={
            <>
              <span className="block">Delete your account.</span>
              <span className="serif-accent mt-1 block text-forest">Or just your data.</span>
            </>
          }
          intro="This page explains how to request deletion of your REED account and associated personal data, and how to remove the scripts, settings and recordings stored on your Android device. The current Android release does not create a REED account or cloud backup."
        >
          <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            <div className="bg-paper-bright p-4">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink-muted">
                Current Android release
              </dt>
              <dd className="mt-1.5 text-sm font-extrabold text-ink">
                No REED account required
              </dd>
            </div>
            <div className="bg-paper-bright p-4">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink-muted">
                Scripts &amp; recordings
              </dt>
              <dd className="mt-1.5 text-sm font-extrabold text-ink">Stored on your device</dd>
            </div>
            <div className="bg-paper-bright p-4">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink-muted">
                Online request form
              </dt>
              <dd className="mt-1.5 text-sm font-extrabold text-[#8f2c20]">Not connected yet</dd>
            </div>
          </dl>
        </PageHero>

        <div className="shell grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14 lg:py-16 xl:gap-20">
          <div className="min-w-0 max-w-3xl">
            <section aria-labelledby="on-device-title">
              <p className="section-label">Fastest route</p>
              <h2
                id="on-device-title"
                className="mt-4 text-balance text-[1.85rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.2rem]"
              >
                Remove the data on your device.
              </h2>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                In the current release, your scripts, settings and reading positions live inside
                REED’s private storage on your device. You can remove them directly, without
                waiting for a request:
              </p>

              <ol className="mt-7 flex flex-col gap-7">
                <li className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-extrabold text-paper"
                    aria-hidden="true"
                  >
                    1
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      Delete your scripts in REED
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                      Open REED, go to <strong className="font-bold text-ink">Settings</strong> and
                      choose <strong className="font-bold text-ink">Delete all scripts</strong>, then
                      confirm. To remove only some scripts, delete them individually from your
                      script library.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-extrabold text-paper"
                    aria-hidden="true"
                  >
                    2
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      Delete saved recordings from your gallery
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                      Open your gallery app and remove the takes you saved from{' '}
                      <strong className="font-bold text-ink">Movies/REED</strong>. Saved videos
                      stay in your gallery even if you uninstall REED, so delete them there
                      separately.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-extrabold text-paper"
                    aria-hidden="true"
                  >
                    3
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      Clear app storage or uninstall REED
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                      Open Android <strong className="font-bold text-ink">Settings → Apps → REED → Storage</strong>{' '}
                      and choose <strong className="font-bold text-ink">Clear storage</strong>, or
                      uninstall REED. This removes the remaining scripts, preferences, reading
                      positions, temporary recordings and granted permissions from the device. Any
                      .txt files you exported and videos you saved stay where you put them.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-extrabold text-paper"
                    aria-hidden="true"
                  >
                    4
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      Check Android device backup
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                      If device backup is turned on, Android may keep a copy of REED’s app data in
                      your Google account backup. REED cannot access or delete that copy for you.
                      Manage or remove it in your device backup settings or Google account.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-7 flex gap-3 rounded-2xl border border-line bg-paper-bright p-4 sm:p-5">
                <Info size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ink-soft">
                  <strong className="font-extrabold text-ink">Before you clear everything:</strong>{' '}
                  if you want to keep a script, open it in the editor and use the download control
                  to export a .txt copy first. The current release has no cloud backup or
                  cross-device sync.
                </p>
              </div>
            </section>

            <section
              aria-labelledby="request-scope-title"
              className="mt-14 border-t border-line pt-12"
            >
              <p className="section-label">Online requests</p>
              <h2
                id="request-scope-title"
                className="mt-4 text-balance text-[1.85rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.2rem]"
              >
                What a deletion request will cover.
              </h2>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                There is no REED account or cloud data to delete in the current Android release.
                When an account or cloud backend is added, a verified request will be handled as
                follows:
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <article className="rounded-2xl border border-line bg-paper-bright p-5">
                  <h3 className="text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                    Deleted after verification
                  </h3>
                  <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Your REED account and profile details.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Cloud-backed scripts, settings and sync data linked to the account.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Other personal data we hold that is linked to the account, unless the law requires us to keep it.</span>
                    </li>
                  </ul>
                </article>

                <article className="rounded-2xl border border-line bg-paper-bright p-5">
                  <h3 className="text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                    Not deleted by this request
                  </h3>
                  <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Scripts, settings and saved videos stored on your device — remove those with the steps above.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Copies in your Android device backup, which is controlled by Google.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Google Play purchase and billing records, which are kept by Google.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                      <span>Limited records REED must keep by law, or to prevent fraud and protect legal claims.</span>
                    </li>
                  </ul>
                </article>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                Once the deletion backend is connected, we will verify control of the email address
                before acting, respond within the period required by applicable law, and tell you
                what was deleted or retained. The relevant legal details are in our{' '}
                <a
                  href="/privacy-policy#deletion"
                  className="font-bold text-forest underline decoration-amber decoration-2 underline-offset-4"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            <section
              aria-labelledby="subscription-title"
              className="mt-14 overflow-hidden rounded-[1.75rem] bg-forest text-paper"
            >
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:p-8">
                <div className="min-w-0">
                  <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-mint">
                    <CreditCard size={15} aria-hidden="true" />
                    Separate from deletion
                  </p>
                  <h2
                    id="subscription-title"
                    className="mt-4 text-balance text-[1.55rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-paper sm:text-[1.8rem]"
                  >
                    Deleting REED data does not cancel a Google Play subscription.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/75">
                    If you subscribe to REED Pro when it launches, Google Play manages the
                    subscription. Cancel it in Google Play → Payments &amp; subscriptions →
                    Subscriptions. REED Pro is not yet on sale, so there is nothing to cancel
                    today.
                  </p>
                </div>
                <a
                  href="https://play.google.com/store/account/subscriptions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--on-dark shrink-0"
                >
                  Google Play subscriptions
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </section>

            <section
              aria-labelledby="after-deletion-title"
              className="mt-12 border-t border-line pt-10"
            >
              <h2
                id="after-deletion-title"
                className="text-balance text-[1.35rem] font-extrabold leading-snug tracking-[-0.03em] text-ink"
              >
                What happens to app permissions?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                Clearing app storage or uninstalling REED resets the permissions you granted it.
                If you only delete your scripts, camera, microphone and “Display over other apps”
                permissions stay as they are until you change them in{' '}
                <strong className="font-bold text-ink">Android Settings → Apps → REED → Permissions</strong>.
              </p>
            </section>
          </div>

          <aside id="request-form" aria-labelledby="request-form-title" className="min-w-0 scroll-mt-28">
            <div className="rounded-[1.75rem] border border-line bg-paper-bright p-5 sm:p-7 lg:sticky lg:top-28">
              <p className="section-label">Online request</p>
              <h2
                id="request-form-title"
                className="mt-4 text-balance text-[1.65rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink"
              >
                Request account or cloud data deletion.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                This interface is for a REED account or cloud data request. Use the steps on this
                page to remove data that lives only on your device.
              </p>

              <DeletionRequestForm supportEmail={SUPPORT_EMAIL} />
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
