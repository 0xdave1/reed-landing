import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';
import { SupportEmail } from '@/components/support-email';
import { pageMetadata } from '@/lib/seo';
import {
  EFFECTIVE_DATE,
  GOVERNING_JURISDICTION,
  LAST_UPDATED,
  LEGAL_ADDRESS,
  LEGAL_ENTITY,
} from '@/lib/site';

const SECTIONS = [
  { id: 'acceptance', title: 'Acceptance of these Terms' },
  { id: 'description', title: 'Description of the Service' },
  { id: 'eligibility', title: 'Eligibility' },
  { id: 'accounts', title: 'Accounts and security' },
  { id: 'responsibilities', title: 'User responsibilities' },
  { id: 'user-content', title: 'Scripts and User Content' },
  { id: 'acceptable-use', title: 'Acceptable use' },
  { id: 'free-plan', title: 'Free plan' },
  { id: 'pro-plan', title: 'REED Pro' },
  { id: 'billing', title: 'Subscription billing' },
  { id: 'auto-renewal', title: 'Automatic renewal' },
  { id: 'cancellation', title: 'Cancellation' },
  { id: 'refunds', title: 'Refunds and billing disputes' },
  { id: 'google-play', title: 'Google Play billing' },
  { id: 'availability', title: 'Service availability and changes' },
  { id: 'ip', title: 'Intellectual property' },
  { id: 'third-party', title: 'Third-party services' },
  { id: 'termination', title: 'Suspension and termination' },
  { id: 'disclaimers', title: 'Disclaimers' },
  { id: 'liability', title: 'Limitation of liability' },
  { id: 'indemnity', title: 'Indemnification' },
  { id: 'changes', title: 'Changes to these Terms' },
  { id: 'governing-law', title: 'Governing law and disputes' },
  { id: 'contact', title: 'Contact' },
];

const PLACEHOLDER_ITEMS = [
  'Legal entity name',
  'Registered business address',
  'Governing jurisdiction',
  'Effective date',
  'Liability cap',
  'Support email',
];

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description:
    'The terms that govern use of the REED Android teleprompter and website, including scripts and recordings, acceptable use, planned Free and Pro plans, Google Play subscriptions, disclaimers and liability.',
  path: '/terms',
  socialTitle: 'REED Terms of Service',
});

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal · Terms"
      title={
        <>
          <span className="block">Terms of</span>
          <span className="serif-accent mt-1 block text-forest">Service.</span>
        </>
      }
      intro="These Terms are the agreement between you and REED for the REED Android app and this website. They cover how you may use REED, who owns your scripts, how planned subscriptions will work through Google Play, and the limits of our responsibility."
      lastUpdated={LAST_UPDATED}
      effectiveDate={EFFECTIVE_DATE}
      sections={SECTIONS}
      placeholderItems={PLACEHOLDER_ITEMS}
      relatedLinks={[
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/delete-account', label: 'Account Deletion' },
        { href: '/support', label: 'Support' },
      ]}
    >
      <section id="acceptance">
        <h2>1. Acceptance of these Terms</h2>
        <p>
          These Terms of Service (“Terms”) are a legal agreement between you and{' '}
          <span className="placeholder">{LEGAL_ENTITY}</span> (“REED”, “we”, “us” or “our”). They
          govern your access to and use of the REED Android application (the “App”) and the website
          at <a href="https://joinreed.vercel.app">joinreed.vercel.app</a> (together with the App,
          the “Service”).
        </p>
        <p>
          By installing, accessing or using the Service, you agree to these Terms and our{' '}
          <a href="/privacy-policy">Privacy Policy</a>. If you do not agree, do not use the
          Service. If you use the Service on behalf of an organisation, you confirm that you have
          authority to bind that organisation to these Terms.
        </p>
        <p>
          If you download the App through Google Play, Google Play’s terms also apply to your use
          of the store. If these Terms conflict with Google Play’s terms about your relationship
          with REED, these Terms govern that relationship. If you and REED have signed a separate
          written agreement that expressly overrides these Terms, that agreement prevails.
        </p>
      </section>

      <section id="description">
        <h2>2. Description of the Service</h2>
        <p>
          REED is an Android teleprompter designed to help you prepare a script, position your
          reading pace and display, and perform on camera. Depending on the version you install
          and your device, features include:
        </p>
        <ul>
          <li>a script library with paste, plain-text import (up to 2 MB), autosave, word count, read-time estimate and .txt export;</li>
          <li>Reading Studio with automatic and manual scrolling, 40–240 wpm pace control, pause and resume, countdown, display settings and reading-position memory;</li>
          <li>a floating teleprompter overlay that appears above another camera app using Android’s “Display over other apps” permission; and</li>
          <li>Camera Studio for recording with the script near the lens, reviewing the take and saving it to your gallery.</li>
        </ul>
        <p>
          The current Android release stores scripts and settings on your device and does not
          require a REED account. Some features depend on Android permissions, device hardware,
          operating-system version and the behaviour of third-party camera apps. We do not
          guarantee that the floating overlay will work with every camera app or device. The
          Website is informational and does not itself provide the teleprompter.
        </p>
      </section>

      <section id="eligibility">
        <h2>3. Eligibility</h2>
        <p>
          You must be at least 13 years old, or the minimum age of digital consent where you live
          if that age is higher, and legally able to enter into a binding agreement. If you are
          under 18, you must have permission from a parent or legal guardian to use the Service.
          You may not use the Service if applicable law prohibits you from doing so or if we have
          previously terminated your access for a breach of these Terms.
        </p>
      </section>

      <section id="accounts">
        <h2>4. Accounts and security</h2>
        <p>
          The current Android release does not create a REED account and does not use a REED
          username or password. You are responsible for the security of your device and your
          Google Play account, and for anyone who uses the App on your device.
        </p>
        <p>
          If a future version introduces a REED account, you must provide accurate information,
          keep your credentials confidential and tell us promptly if you believe your account has
          been compromised. You may not share access in a way that breaks these Terms or
          applicable law.
        </p>
      </section>

      <section id="responsibilities">
        <h2>5. User responsibilities</h2>
        <p>You agree to:</p>
        <ul>
          <li>use the Service only in compliance with applicable laws and regulations;</li>
          <li>obtain any consent required before recording or publishing another person’s voice, image or information;</li>
          <li>grant camera, microphone and overlay permissions only when you choose to use those features, and manage those permissions in Android settings;</li>
          <li>keep your own backups of scripts and recordings you need — the current release has no cloud backup or cross-device sync;</li>
          <li>use the Service only with scripts, footage and material you have the right to use; and</li>
          <li>comply with the terms of any camera app, platform or service you use alongside REED.</li>
        </ul>
        <p>
          You are responsible for your device, data connection, storage space and any third-party
          charges associated with your device or Google Play account.
        </p>
      </section>

      <section id="user-content">
        <h2>6. Scripts and User Content</h2>
        <p>
          You keep all rights you have in the scripts, recordings, text and other material you
          create, paste, record or export using the Service (“User Content”). REED does not claim
          ownership of User Content.
        </p>
        <p>
          In the current release, REED processes User Content locally on your device and does not
          receive it. You give us only the limited permission needed to process User Content on
          your device so the App can function. If a future feature requires us to host, back up or
          synchronise User Content, we will update these Terms and our Privacy Policy and obtain
          any consent required before enabling that feature.
        </p>
        <p>
          You are responsible for User Content and for making sure you have the rights and
          consents needed to use it. We do not review scripts or recordings because they do not
          leave your device, and we do not treat anything you keep locally as confidential
          information provided to REED. You should not rely on REED as your only copy of an
          important script or recording.
        </p>
      </section>

      <section id="acceptable-use">
        <h2>7. Acceptable use</h2>
        <p>You may use the Service only for lawful purposes and in line with these Terms. You may not:</p>
        <ul>
          <li>use the Service for illegal, fraudulent, harassing, hateful, exploitative or deceptive activity;</li>
          <li>record, share or publish another person’s image, voice or personal information without any consent required by law;</li>
          <li>copy, modify, distribute, sell, rent, lease, sublicense or provide the Service to others as a service bureau or competing product;</li>
          <li>reverse engineer, decompile or disassemble the App, except to the extent applicable law expressly permits it;</li>
          <li>interfere with, disable, circumvent or bypass security controls, usage limits, subscription entitlements or billing once those features are enabled;</li>
          <li>introduce malware, probe or attack our systems or another person’s systems, or interfere with other users or services; or</li>
          <li>remove or obscure proprietary notices, or use the Service in a way that suggests endorsement by REED without our written permission.</li>
        </ul>
        <p>
          We may investigate suspected violations and take the action described in section 18.
        </p>
      </section>

      <section id="free-plan">
        <h2>8. Free plan</h2>
        <p>
          At launch, the Free plan will be priced at <strong>₦0</strong> and will include the core
          script library, automatic and manual scrolling, adjustable pace, pause and resume,
          countdown and Camera Studio features. The Free plan also includes{' '}
          <strong>15 minutes of floating teleprompter usage per calendar month</strong>.
        </p>
        <p>
          The current release does not enforce a floating-usage allowance or include Google Play
          Billing. These plan terms describe how the Free plan is intended to operate when billing
          is enabled at launch. The monthly allowance applies per calendar month; we will publish
          how usage is measured and when the allowance resets before the limit is enforced. We may
          improve or adjust the Free plan with notice where required by law.
        </p>
      </section>

      <section id="pro-plan">
        <h2>9. REED Pro</h2>
        <p>
          REED Pro is proposed at <strong>₦3,000 per month</strong> or{' '}
          <strong>₦25,000 per year</strong>. While a Pro subscription is entitled, it includes
          everything in the Free plan plus <strong>unlimited floating teleprompter usage</strong>.
        </p>
        <p>
          Pro is not yet available for purchase, and no payment can be taken through the Service
          today. We will not offer Pro for sale until Google Play Billing and the related
          entitlement flow are configured and tested. The final price, billing period, taxes and
          included features will be shown in the Google Play purchase screen before you pay, and
          the Google Play listing will prevail if it differs from this page at the time of
          purchase.
        </p>
      </section>

      <section id="billing">
        <h2>10. Subscription billing</h2>
        <p>
          When Pro becomes available, subscriptions will be sold and billed through Google Play.
          You will pay the price displayed by Google Play at checkout, including applicable taxes.
          Prices shown on this Website are in Nigerian naira (₦) and are proposed for launch;
          Google Play may show an equivalent in your local currency.
        </p>
        <p>
          You authorise Google Play to charge your selected payment method at the start of each
          billing period. REED does not process or store your full payment card details. You must
          keep your Google Play payment method up to date. If a payment fails, Google Play may
          suspend or cancel the subscription and Pro access may end.
        </p>
      </section>

      <section id="auto-renewal">
        <h2>11. Automatic renewal</h2>
        <p>
          Pro subscriptions are recurring and will renew automatically at the end of each monthly
          or annual billing period unless you cancel before renewal through Google Play. The
          renewal will be at the price shown by Google Play for the next period, after any notice
          Google Play or we provide. We do not currently offer a free trial or a lifetime purchase.
        </p>
      </section>

      <section id="cancellation">
        <h2>12. Cancellation</h2>
        <p>
          You can cancel or manage a Pro subscription in Google Play: open the Google Play Store
          app, tap your Profile icon, choose <strong>Payments &amp; subscriptions → Subscriptions</strong>,
          select REED and tap Cancel. You can also use the{' '}
          <a
            href="https://play.google.com/store/account/subscriptions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Play subscriptions page
          </a>
          .
        </p>
        <p>
          Cancellation stops future renewals. Unless Google Play states otherwise, Pro access
          continues until the end of the billing period you already paid for and then ends.
          Deleting the App, clearing your data or sending an account deletion request does not
          cancel a Google Play subscription. We do not charge a separate cancellation fee.
        </p>
      </section>

      <section id="refunds">
        <h2>13. Refunds and billing disputes</h2>
        <p>
          Google Play handles payments and refund requests under its own policies. If you believe
          you were charged in error, request a refund through Google Play first. If you cannot
          resolve the issue there, contact us at the support details in section 24 with your
          Google Play order ID; do not send your full card details. Refunds are not guaranteed
          except where required by applicable law or Google Play policy.
        </p>
        <p>
          Nothing in these Terms limits any statutory refund or cancellation right you have under
          the consumer laws of your country of residence. If you cancel, you will not receive a
          refund for time already used unless the law or Google Play policy requires one.
        </p>
      </section>

      <section id="google-play">
        <h2>14. Google Play billing</h2>
        <p>
          Google Play is a separate service operated by Google. Purchases, payment methods,
          receipts, renewal notices and subscription management are provided through Google Play
          and are subject to Google Play’s terms and privacy policy. REED may receive and store
          limited purchase and entitlement information from Google Play to unlock Pro, restore
          purchases, prevent fraud and answer support questions.
        </p>
        <p>
          Google Play Billing is not enabled in the current release. If you see a charge that
          mentions REED before Pro is announced as available, do not treat this Website as
          confirmation of that purchase — contact Google Play using the details in your receipt.
        </p>
      </section>

      <section id="availability">
        <h2>15. Service availability and changes</h2>
        <p>
          We aim to keep REED working reliably, but the Service is provided on an “as available”
          basis. We do not guarantee that it will be uninterrupted, secure, error-free or
          compatible with every device, Android version, camera app or future operating-system
          change. Features may be added, changed, suspended or discontinued, including while a
          feature is described as coming soon or proposed.
        </p>
        <p>
          We may release updates that change behaviour, fix defects or improve security. You may
          need to install an update to keep using the App or to receive fixes. If we discontinue a
          paid feature during a period you have already paid for, we will handle it in line with
          applicable law and Google Play’s policies.
        </p>
      </section>

      <section id="ip">
        <h2>16. Intellectual property</h2>
        <p>
          The Service, including the REED name, logo, app design, interface, text, graphics,
          software, documentation and all related intellectual property, is owned by REED or its
          licensors and is protected by applicable laws. We reserve all rights not expressly
          granted in these Terms.
        </p>
        <p>
          Subject to your compliance with these Terms, we grant you a limited, personal,
          non-exclusive, non-transferable, non-sublicensable and revocable licence to install and
          use the App on Android devices you own or control for personal use. You may not use the
          REED name or marks without our prior written permission. Open-source components
          included in the App are licensed under their own licences, which prevail over this
          section where they conflict.
        </p>
        <p>
          If you send us suggestions or feedback about REED, you allow us to use it without any
          obligation to you, provided we do not publicly identify you as the source without your
          permission.
        </p>
      </section>

      <section id="third-party">
        <h2>17. Third-party services</h2>
        <p>
          The Service may interact with third-party services such as Google Play, Android’s device
          backup, your device’s camera app, your email provider or a hosting provider. We do not
          control those services and are not responsible for their content, availability,
          security or privacy practices. Links on this Website do not mean we endorse the
          destination. Your use of a third-party service is governed by its own terms and privacy
          policy.
        </p>
      </section>

      <section id="termination">
        <h2>18. Suspension and termination</h2>
        <p>
          You may stop using the Service at any time by uninstalling the App and, if you have a
          subscription, cancelling it through Google Play. We may suspend or terminate your access
          or refuse to provide the Service if we reasonably believe you have breached these Terms,
          applicable law or the rights of others; if necessary to prevent fraud, security risk or
          harm; or if required by law.
        </p>
        <p>
          Because the current App has no REED account and stores data locally, ending these Terms
          does not remotely erase your device. You must stop using the App and remove it if these
          Terms end. If a future account or paid feature exists, we will explain the effect of
          suspension or termination in the App or related policy. Termination does not affect any
          right or obligation that arose before it, and refunds for a terminated subscription are
          governed by applicable law and Google Play policy.
        </p>
      </section>

      <section id="disclaimers">
        <h2>19. Disclaimers</h2>
        <p>
          To the maximum extent permitted by applicable law, the Service is provided “as is” and
          “as available”, with all faults and without warranties of any kind, whether express,
          implied or statutory. We disclaim implied warranties of merchantability, fitness for a
          particular purpose, title, non-infringement, accuracy, quiet enjoyment and
          uninterrupted availability.
        </p>
        <p>
          We do not warrant that the Service will meet your requirements, improve your on-camera
          delivery, be compatible with any particular camera app or device, be free of errors or
          harmful code, or preserve any script or recording. You are responsible for keeping
          backups and for verifying any recording before you rely on it. Some jurisdictions do
          not allow the exclusion of certain warranties, so parts of this section may not apply
          to you. Nothing in these Terms excludes a warranty or right that cannot lawfully be
          excluded.
        </p>
      </section>

      <section id="liability">
        <h2>20. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by applicable law, REED and its affiliates, officers,
          directors, employees and agents will not be liable for any indirect, incidental,
          special, consequential, exemplary or punitive damages, or for any loss of profits,
          revenue, scripts, recordings, data, goodwill, opportunity or business interruption,
          arising out of or relating to the Service or these Terms, even if advised of the
          possibility.
        </p>
        <p>
          Subject to the rest of this section, REED’s total aggregate liability for all claims
          arising out of or relating to the Service or these Terms will not exceed the greater of
          (a) the total amount you paid to REED for the Service in the 12 months immediately
          before the event giving rise to the claim, or (b) ₦
          <span className="placeholder">[LIABILITY CAP]</span>.
        </p>
        <p>
          Nothing in these Terms limits or excludes liability for death or personal injury caused
          by negligence, fraud or intentional misconduct, or for any other liability that cannot
          be limited or excluded by applicable law. Some jurisdictions do not allow certain
          limitations, so some parts of this section may not apply to you; in that case our
          liability is limited to the smallest extent permitted by law.
        </p>
      </section>

      <section id="indemnity">
        <h2>21. Indemnification</h2>
        <p>
          To the extent permitted by applicable law, you agree to indemnify, defend and hold
          harmless REED and its affiliates, officers, directors, employees and agents from and
          against claims, liabilities, damages, losses and reasonable costs (including legal
          fees) arising out of: (a) your User Content; (b) your breach of these Terms; (c) your
          violation of any law or third-party right; or (d) your misuse of the Service. This
          obligation does not apply to the extent a claim arises from REED’s own negligence,
          wilful misconduct or breach of these Terms, and it does not limit any consumer rights
          that cannot be waived under the law of your country of residence.
        </p>
      </section>

      <section id="changes">
        <h2>22. Changes to these Terms</h2>
        <p>
          We may update these Terms as REED evolves. When we do, we will post the updated Terms
          on this page and change the “Last updated” date. If a change is material, we will
          provide reasonable notice before it takes effect, for example by posting a prominent
          notice on this Website or in the App, unless the change is required urgently by law or
          to protect security. Changes apply prospectively. If you do not agree to updated Terms,
          you should stop using the Service; continuing to use it after the effective date means
          you accept the updated Terms.
        </p>
      </section>

      <section id="governing-law">
        <h2>23. Governing law and disputes</h2>
        <p>
          These Terms and any dispute arising out of or relating to them, the Service or your use
          of REED are governed by the laws of{' '}
          <span className="placeholder">{GOVERNING_JURISDICTION}</span>, without regard to
          conflict-of-law rules. Subject to mandatory consumer protections and any right you have
          to bring a claim in your local courts, you and REED agree to submit disputes to the
          non-exclusive jurisdiction of the courts located in{' '}
          <span className="placeholder">{GOVERNING_JURISDICTION}</span>.
        </p>
        <p>
          Before filing a claim, please contact us using the details in section 24 so we can try
          to resolve the issue informally. Nothing in this section prevents either party from
          seeking urgent injunctive relief or exercising a right that cannot be waived under the
          consumer law of your country of residence.
        </p>
      </section>

      <section id="contact">
        <h2>24. Contact</h2>
        <p>
          These Terms are issued by <span className="placeholder">{LEGAL_ENTITY}</span>, located at{' '}
          <span className="placeholder">{LEGAL_ADDRESS}</span>. Questions about these Terms, the
          Service or a subscription should be sent to <SupportEmail />.
        </p>
        <p>
          Our support email address is still being finalised and must be configured before
          release; until then, no email address listed on this site is active. You can also visit
          the <a href="/support">Support page</a> or read our{' '}
          <a href="/privacy-policy">Privacy Policy</a>.
        </p>
        <p>
          Effective date: <span className="placeholder">{EFFECTIVE_DATE}</span>. Last updated:{' '}
          {LAST_UPDATED}.
        </p>
      </section>
    </LegalPage>
  );
}
