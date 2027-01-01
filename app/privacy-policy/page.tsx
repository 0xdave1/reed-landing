import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';
import { SupportEmail } from '@/components/support-email';
import { pageMetadata } from '@/lib/seo';
import { EFFECTIVE_DATE, LAST_UPDATED, LEGAL_ADDRESS, LEGAL_ENTITY } from '@/lib/site';

const SECTIONS = [
  { id: 'scope', title: 'Overview and scope' },
  { id: 'information-we-collect', title: 'Information we collect' },
  { id: 'accounts', title: 'Accounts and authentication' },
  { id: 'email-profile', title: 'Email and profile information' },
  { id: 'local-scripts', title: 'Scripts and settings on your device' },
  { id: 'camera-recordings', title: 'Camera, microphone and recordings' },
  { id: 'permissions', title: 'App permissions' },
  { id: 'cloud-backup', title: 'Cloud backup and synchronisation' },
  { id: 'supabase', title: 'Supabase infrastructure' },
  { id: 'subscriptions', title: 'Google Play purchases and subscriptions' },
  { id: 'analytics', title: 'Analytics and diagnostics' },
  { id: 'website', title: 'Website, cookies and hosting' },
  { id: 'sharing', title: 'How we share information' },
  { id: 'retention', title: 'Data retention' },
  { id: 'security', title: 'How we protect information' },
  { id: 'rights', title: 'Your privacy rights and choices' },
  { id: 'deletion', title: 'Account and data deletion' },
  { id: 'children', title: 'Children’s privacy' },
  { id: 'international', title: 'International data transfers' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact and legal details' },
];

const PLACEHOLDER_ITEMS = [
  'Legal entity name',
  'Registered business address',
  'Effective date',
  'Support email',
  'Support email retention period',
  'Deletion request retention period',
];

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How REED handles scripts, settings, camera and microphone access, recordings, support messages and website logs. The current Android app stores scripts on your device and does not operate a cloud backend.',
  path: '/privacy-policy',
  socialTitle: 'REED Privacy Policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      label="Legal · Privacy"
      title={
        <>
          <span className="block">Privacy</span>
          <span className="serif-accent mt-1 block text-forest">Policy.</span>
        </>
      }
      intro="This policy explains what REED does with your information when you use the REED Android app or visit this website. The short version: your scripts stay on your device in the current release, and we do not operate a cloud backend that receives them."
      lastUpdated={LAST_UPDATED}
      effectiveDate={EFFECTIVE_DATE}
      sections={SECTIONS}
      placeholderItems={PLACEHOLDER_ITEMS}
      relatedLinks={[
        { href: '/terms', label: 'Terms of Service' },
        { href: '/delete-account', label: 'Account Deletion' },
        { href: '/support', label: 'Support' },
      ]}
    >
      <section id="scope">
        <h2>1. Overview and scope</h2>
        <p>
          This Privacy Policy explains how <span className="placeholder">{LEGAL_ENTITY}</span>{' '}
          (“REED”, “we”, “us” or “our”) handles information in connection with the REED Android
          application (the “App”) and the website at{' '}
          <a href="https://joinreed.vercel.app">joinreed.vercel.app</a> (the “Website”).
        </p>
        <p>
          In this policy, “personal information” means information that can identify you or can
          reasonably be linked to you. The current Android release is designed to work without a
          REED account. Scripts, settings and recordings stay on your device, and REED does not
          operate a server that receives them.
        </p>
        <p>
          This policy does not cover the Google Play Store, Android’s own device backup, third-party
          camera apps you use with the floating teleprompter, or other services we do not control.
          Those services have their own privacy policies. Where a feature described below is not yet
          enabled, we say so.
        </p>
      </section>

      <section id="information-we-collect">
        <h2>2. Information we collect</h2>
        <p>
          The table below summarises the categories of information involved when you use REED. Each
          category is explained in more detail in the sections that follow.
        </p>
        <p className="mb-2 text-xs font-semibold text-ink-muted sm:hidden" aria-hidden="true">
          Swipe the table sideways to see all three columns.
        </p>
        <div
          role="region"
          aria-label="Information we collect table"
          tabIndex={0}
          className="my-6 overflow-x-auto rounded-2xl border border-line bg-paper-bright"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Categories of information, where they come from and how they are handled
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-extrabold text-ink">
                  Category
                </th>
                <th scope="col" className="px-4 py-3 font-extrabold text-ink">
                  Where it comes from
                </th>
                <th scope="col" className="px-4 py-3 font-extrabold text-ink">
                  Does REED receive it?
                </th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-bold text-ink">Scripts and app settings</td>
                <td className="px-4 py-3">You, in the App</td>
                <td className="px-4 py-3">No — stored on your device</td>
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-bold text-ink">Camera and microphone content</td>
                <td className="px-4 py-3">Your device, when you record in Camera Studio</td>
                <td className="px-4 py-3">No — processed and saved on your device</td>
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-bold text-ink">Support messages</td>
                <td className="px-4 py-3">You, if you email us</td>
                <td className="px-4 py-3">Yes, once a support email is configured</td>
              </tr>
              <tr className="border-b border-line">
                <td className="px-4 py-3 font-bold text-ink">Deletion request details</td>
                <td className="px-4 py-3">You, if you use the request form</td>
                <td className="px-4 py-3">Not yet — the form is not connected</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-ink">Website request logs</td>
                <td className="px-4 py-3">Your browser and device</td>
                <td className="px-4 py-3">Processed by our hosting provider</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="accounts">
        <h2>3. Accounts and authentication</h2>
        <p>
          <strong>Current Android release.</strong> REED does not require or offer a REED account.
          There is no sign-up, username, password, email verification, magic link or social login.
          The App opens directly to your local library.
        </p>
        <p>
          <strong>Website.</strong> This Website does not offer user accounts or sign-in.
        </p>
        <p>
          <strong>If accounts are added.</strong> If a future version enables a REED account, cloud
          backup or other authenticated feature, we will describe the account data, authentication
          providers, storage location and deletion process in an updated policy before that feature
          is made available.
        </p>
      </section>

      <section id="email-profile">
        <h2>4. Email addresses and profile information</h2>
        <p>
          The Android App does not ask for your email address, name, phone number, postal address,
          contacts or precise location. The Website does not ask you to create a profile.
        </p>
        <p>
          <strong>Support requests.</strong> If you email us, we receive your email address, the
          contents of your message and any attachments or details you choose to include, such as
          your device model, Android version or a screenshot. Support contact details are still
          being finalised: <SupportEmail />. Until a support email is configured, the Support page
          cannot provide a working email address.
        </p>
        <p>
          <strong>Account deletion requests.</strong> The Account Deletion form asks for your email
          address, a confirmation of that email and an acknowledgement. The form is not yet
          connected to a deletion backend: submitting it returns an error and does not send or
          store your details. When a backend is connected, we will use those details to verify and
          process your request.
        </p>
      </section>

      <section id="local-scripts">
        <h2>5. Scripts and settings stored on your device</h2>
        <p>
          When you write, paste or import a script, the App stores the script title, script body,
          word count and related metadata in app-private storage on your device. Importing a
          plain-text file reads only the file you choose through Android’s file picker (up to 2
          MB), and the imported text is saved locally. The App also stores
          your preferences, such as reading speed, font size and weight, alignment, line spacing,
          reading width, text colour, countdown, mirroring, background opacity and reading
          position.
        </p>
        <p>
          This information stays in the App’s private storage on your device. The current release
          does not transmit it to REED or to any third party. It is not linked to a REED account
          because there is no account.
        </p>
        <p>
          You can remove locally stored scripts with <strong>Settings → Delete all scripts</strong>,
          by deleting individual scripts in your library, by clearing the App’s storage in Android
          settings, or by uninstalling the App. A copy you export as a .txt file is saved wherever
          you choose in Android’s file picker and is then outside the App’s control.
        </p>
        <p>
          Android’s own device backup may copy app data if you have backup enabled on your device.
          That backup is controlled by Android and your Google account, not by REED. See section 8
          below.
        </p>
      </section>

      <section id="camera-recordings">
        <h2>6. Camera, microphone and recordings</h2>
        <p>
          REED uses your camera and microphone only when you choose to use Camera Studio. The live
          camera preview is displayed on your device and is not sent to REED.
        </p>
        <p>
          When you record a take, the video and audio are captured on your device and written to
          temporary app storage so you can review the take. If you choose to save it, REED saves a
          copy to your gallery or Movies/REED folder on your device. If you discard the take, it is
          not added to your gallery. The current release does not upload recordings, audio or video
          to REED servers and does not use them to train models or for advertising.
        </p>
        <p>
          Saved videos remain on your device until you delete them. Uninstalling REED does not
          delete videos you already saved to your gallery.
        </p>
      </section>

      <section id="permissions">
        <h2>7. App permissions</h2>
        <p>REED asks Android for permissions only to provide the features you choose to use:</p>
        <ul>
          <li>
            <strong>Camera</strong> — to show the live preview and record video in Camera Studio.
          </li>
          <li>
            <strong>Microphone</strong> — to record audio with your take in Camera Studio when you
            allow it.
          </li>
          <li>
            <strong>Display over other apps</strong> (Android’s “Appear on top” permission) — to
            draw the floating teleprompter over another camera app.
          </li>
          <li>
            <strong>Notifications</strong> — to show the ongoing notification that identifies an
            active floating overlay, including on Android 13 and later.
          </li>
          <li>
            <strong>Foreground service</strong> — to keep the floating overlay running while you
            use another app.
          </li>
          <li>
            <strong>Files and media</strong> — through Android’s system file picker when you import
            a plain-text script (up to 2 MB) or export a .txt script, and through the media store
            when you save a recording. On Android 9 and older, REED may request legacy storage
            permission to save videos to your gallery.
          </li>
        </ul>
        <p>
          The current Android release does not request the Android Internet permission. If a future
          release enables Google Play Billing or a cloud feature, it may need network access and
          this policy will be updated before that feature is enabled.
        </p>
        <p>
          You can review or withdraw permissions at any time in Android Settings → Apps → REED →
          Permissions. If you deny camera or microphone access, Camera Studio may not work. If you
          deny “Display over other apps”, the floating teleprompter cannot appear over other apps.
        </p>
      </section>

      <section id="cloud-backup">
        <h2>8. Cloud script backup and synchronisation</h2>
        <p>
          <strong>REED cloud backup and synchronisation are not enabled in the current Android
          release.</strong> There is no REED account, no cross-device script sync and no REED cloud
          database holding your scripts. If you install REED on another device, your scripts will
          not follow you unless you export and move them yourself.
        </p>
        <p>
          <strong>Android device backup.</strong> Android can back up app data to your Google
          account when device backup is enabled in your device settings. If that setting is on,
          Android may include REED’s local app data, such as scripts and preferences, in your
          device backup. That backup is operated by Google under your Google account and Google’s
          privacy policy. REED does not control it, cannot access it, and cannot restore from it
          on your behalf. You can manage or turn off device backup in Android settings, and you
          can remove backup data through your Google account.
        </p>
        <p>
          If REED adds cloud backup or sync in a future release, we will update this policy to
          describe what is stored, where it is processed, who can access it, how long it is kept
          and how to delete it before the feature is enabled.
        </p>
      </section>

      <section id="supabase">
        <h2>9. Supabase infrastructure</h2>
        <p>
          The current Android App and Website do not use Supabase to store app data, account data
          or deletion requests. The Account Deletion endpoint reports that the service is not
          configured and does not persist the information you type into the form.
        </p>
        <p>
          If REED enables a Supabase-backed feature in the future, this policy will be updated
          before launch to identify the Supabase project and hosting region, the categories of data
          stored, access controls (including row-level security where applicable), retention
          periods, subprocessors and the process for deletion. We will not treat the current form
          as a working deletion mechanism until that backend exists and is verified.
        </p>
      </section>

      <section id="subscriptions">
        <h2>10. Google Play purchases and subscriptions</h2>
        <p>
          <strong>Google Play Billing is not enabled in the current release.</strong> REED Pro is
          not yet available for purchase, no subscriptions are on sale, and we do not receive
          payment information at this time.
        </p>
        <p>
          When subscriptions launch, Google Play will process the purchase and handle payment
          methods, billing, renewals and refunds under Google’s terms and privacy policy. REED
          will not receive your full card or bank details. We may receive and store limited
          transaction information from Google Play, such as a purchase token, order ID, product
          identifier, entitlement status and purchase or renewal time, so that we can unlock Pro,
          restore purchases, prevent fraud, answer billing questions and meet accounting and legal
          obligations.
        </p>
        <p>
          Deleting the App or your REED data does not cancel a Google Play subscription. You
          manage and cancel subscriptions in Google Play.
        </p>
      </section>

      <section id="analytics">
        <h2>11. Usage data, analytics and diagnostics</h2>
        <p>
          The current Android release does not include third-party advertising SDKs, analytics SDKs
          or crash-reporting SDKs. We do not collect advertising identifiers, precise location,
          contacts or cross-app activity. The Website does not currently load analytics or
          advertising tools.
        </p>
        <p>
          If we add product analytics or crash reporting later, we will update this policy and
          provide any consent or opt-out that applies before the tools are enabled.
        </p>
      </section>

      <section id="website">
        <h2>12. Website, cookies and hosting</h2>
        <p>
          REED’s Website is a public informational site. It does not have user accounts, payment
          flows or an advertising network. We do not currently set analytics or advertising
          cookies on the Website.
        </p>
        <p>
          The Website is hosted by Vercel. Like most hosting providers, Vercel processes standard
          technical request data — such as IP address, browser user agent, requested URL,
          timestamps and diagnostic information — to deliver the site, keep it secure, prevent
          abuse and troubleshoot errors. Vercel acts as a service provider for that purpose.
          Information about Vercel’s processing is available in Vercel’s privacy policy.
        </p>
        <p>
          If you click a link to Google Play or another site, that site’s own privacy policy
          applies. If you choose to email us, your email is sent through your email provider and
          arrives at the mailbox we configure for support.
        </p>
      </section>

      <section id="sharing">
        <h2>13. How we share information</h2>
        <p>
          <strong>We do not sell your personal information and do not share it for cross-context
          behavioral advertising.</strong> Because the current App keeps scripts and recordings on
          your device, REED has nothing to share with advertisers or data brokers.
        </p>
        <p>We may share limited information in these circumstances:</p>
        <ul>
          <li>
            <strong>Service providers.</strong> Vercel hosts the Website and processes request
            logs on our behalf. When configured, an email provider will process support
            correspondence, and Google Play will process subscription transactions. If a Supabase
            backend is enabled, Supabase will process account and request data as described in an
            updated policy.
          </li>
          <li>
            <strong>Legal and safety.</strong> We may disclose information if required by law,
            regulation, legal process or a valid government request; to enforce our Terms; to
            investigate fraud or security incidents; or to protect the rights, safety and property
            of REED, our users or others.
          </li>
          <li>
            <strong>Business changes.</strong> If REED is involved in a merger, acquisition,
            financing or sale of assets, information may be transferred as part of that
            transaction, subject to appropriate confidentiality protections and this policy.
          </li>
          <li>
            <strong>With your direction.</strong> We may share information when you ask us to,
            for example when you choose to save a video to your gallery or contact a third party.
          </li>
        </ul>
      </section>

      <section id="retention">
        <h2>14. Data retention</h2>
        <ul>
          <li>
            <strong>Scripts, settings and reading positions</strong> stay on your device until you
            delete them, clear app storage or uninstall REED. REED does not hold a copy, except
            for an Android device backup controlled by your Google account.
          </li>
          <li>
            <strong>Recordings</strong> remain in temporary app storage while you review a take
            and are not saved to your gallery unless you choose to save them. Saved videos remain
            on your device until you delete them.
          </li>
          <li>
            <strong>Support messages</strong> are kept only as long as needed to deal with your
            question and for related recordkeeping, then for no longer than{' '}
            <span className="placeholder">[SUPPORT RETENTION PERIOD]</span> after the matter is
            closed, unless a longer period is required by law.
          </li>
          <li>
            <strong>Deletion request records</strong> will be kept to process and document your
            request and to demonstrate compliance with applicable law, for no longer than{' '}
            <span className="placeholder">[DELETION REQUEST RETENTION PERIOD]</span> after the
            request is completed, unless a longer period is required by law.
          </li>
          <li>
            <strong>Website logs</strong> processed by our hosting provider are retained for the
            limited period configured for the hosting service, then deleted or aggregated.
          </li>
          <li>
            <strong>Google Play transaction records</strong> are retained by Google under Google’s
            policies. REED keeps the limited purchase and entitlement records needed to provide
            Pro access and meet tax, accounting and legal obligations.
          </li>
        </ul>
      </section>

      <section id="security">
        <h2>15. How we protect information</h2>
        <p>
          We use reasonable technical and organisational measures designed to protect the
          information we handle. In the current release, keeping scripts and recordings in
          app-private storage avoids sending them to a server. Android’s app sandbox and permission
          model limit access by other apps, and we limit internal access to support and request
          data to people who need it to do their jobs.
        </p>
        <p>
          No method of storage or transmission is completely secure. You are responsible for
          protecting access to your device, keeping your device updated and choosing where to save
          exported scripts, videos and backups. Please do not send sensitive information, your
          Google password or full payment card details to support.
        </p>
      </section>

      <section id="rights">
        <h2>16. Your privacy rights and choices</h2>
        <p>
          Depending on where you live, you may have rights to access, correct, delete, restrict or
          object to the processing of your personal information; to receive a portable copy; to
          withdraw consent; and to lodge a complaint with your local data protection authority.
          You may also have the right not to be discriminated against for exercising your rights,
          and the right to opt out of the sale or sharing of personal information for cross-context
          behavioral advertising. REED does not sell or share your personal information in that
          way.
        </p>
        <p>
          The App’s local data is under your control on your device. For information we actually
          hold (such as support emails or a future deletion request), you can contact us using the
          details in section 21. We may need to verify your identity before acting on a request.
          You may also use our <a href="/delete-account">Account Deletion</a> page for deletion
          requests.
        </p>
        <p>
          If you are in the EEA, the UK, Nigeria, California or another region with specific
          privacy laws, you may have additional rights under those laws. Where we rely on
          legitimate interests, we balance those interests against your rights; where we rely on
          consent, you can withdraw it at any time.
        </p>
      </section>

      <section id="deletion">
        <h2>17. Account and data deletion</h2>
        <p>
          The current Android release does not create a REED account or store cloud backups. You
          can remove data directly on your device:
        </p>
        <ol>
          <li>
            Delete all scripts in REED under <strong>Settings → Delete all scripts</strong>, or
            delete individual scripts from your library.
          </li>
          <li>Delete saved takes from your gallery, including the Movies/REED folder.</li>
          <li>
            Clear the remaining local data from Android Settings → Apps → REED → Storage → Clear
            storage, or uninstall REED.
          </li>
          <li>
            If you use Android device backup, manage or remove REED’s backup copy in your device
            backup settings.
          </li>
        </ol>
        <p>
          Our <a href="/delete-account">Account Deletion</a> page explains the process for
          deleting a REED account or cloud data if those features become available. The request
          form on that page is not yet connected to a backend and cannot submit or store a
          request. When a backend is connected, we will verify the requester, process verified
          requests within the period required by applicable law and explain what was deleted, what
          was retained for legal reasons and how to cancel a subscription separately.
        </p>
      </section>

      <section id="children">
        <h2>18. Children’s privacy</h2>
        <p>
          REED is not directed to children under 13 (or a higher minimum age where required by
          local law). We do not knowingly collect personal information from children. The current
          Android release does not require an account and keeps scripts on the device. If you
          believe a child has sent us personal information, for example by emailing support,
          contact us and we will delete it.
        </p>
      </section>

      <section id="international">
        <h2>19. International data transfers</h2>
        <p>
          REED is a small service with a global Website. Our hosting provider may process website
          request logs in countries other than yours. Google Play and Android device backup are
          operated by Google and may process data in multiple countries under Google’s policies.
          If we enable a cloud backend, it may store support or request data outside your country.
        </p>
        <p>
          Where applicable law requires safeguards for international transfers, we will use lawful
          transfer mechanisms such as standard contractual clauses or an equivalent mechanism.
          You can contact us for more information about the safeguards that apply to your data.
        </p>
      </section>

      <section id="changes">
        <h2>20. Changes to this policy</h2>
        <p>
          We may update this policy from time to time as REED changes. When we do, we will post
          the updated policy on this page and change the “Last updated” date. If a change is
          material, we will provide additional notice before it takes effect — for example, a
          prominent notice on the Website or in the App — where required by law or appropriate in
          the circumstances. Where the law requires consent, we will ask for it.
        </p>
      </section>

      <section id="contact">
        <h2>21. Contact and legal details</h2>
        <p>
          This policy is issued by <span className="placeholder">{LEGAL_ENTITY}</span>, located at{' '}
          <span className="placeholder">{LEGAL_ADDRESS}</span>.
        </p>
        <p>
          For privacy questions, rights requests or support enquiries, contact us at{' '}
          <SupportEmail />. The support email address is still being finalised and must be
          configured before release; until then, no email address listed on this site is active.
        </p>
        <p>
          Effective date: <span className="placeholder">{EFFECTIVE_DATE}</span>. Last updated:{' '}
          {LAST_UPDATED}.
        </p>
      </section>
    </LegalPage>
  );
}
