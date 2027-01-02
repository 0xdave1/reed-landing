'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CircleAlert, Info } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_DETAILS_LENGTH = 1000;

type FieldErrors = Partial<Record<'email' | 'confirmEmail' | 'acknowledge', string>>;
type Status = 'idle' | 'submitting' | 'unavailable' | 'error';

function validateFields(email: string, confirmEmail: string, acknowledge: boolean): FieldErrors {
  const errors: FieldErrors = {};
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedConfirmEmail = confirmEmail.trim().toLowerCase();

  if (!normalizedEmail) {
    errors.email = 'Enter the email address for your request.';
  } else if (normalizedEmail.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = 'Enter a valid email address, such as name@example.com.';
  }

  if (!normalizedConfirmEmail) {
    errors.confirmEmail = 'Confirm your email address.';
  } else if (normalizedEmail !== normalizedConfirmEmail) {
    errors.confirmEmail = 'The email addresses do not match.';
  }

  if (!acknowledge) {
    errors.acknowledge = 'Confirm that you understand what this request does and does not delete.';
  }

  return errors;
}

export function DeletionRequestForm({ supportEmail }: { supportEmail: string | null }) {
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [details, setDetails] = useState('');
  const [acknowledge, setAcknowledge] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const emailRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const acknowledgeRef = useRef<HTMLInputElement>(null);

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validateFields(email, confirmEmail, acknowledge);
    setErrors(nextErrors);

    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.confirmEmail) {
      confirmRef.current?.focus();
      return;
    }
    if (nextErrors.acknowledge) {
      acknowledgeRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/account-deletion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          confirmEmail: confirmEmail.trim(),
          acknowledge,
          details: details.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as { message?: string } | null;

      if (response.status === 503) {
        setStatus('unavailable');
        setServerMessage(
          data?.message ??
            'Account deletion requests are not connected yet. No request was submitted and nothing was stored.',
        );
        return;
      }

      if (!response.ok) {
        setStatus('error');
        setServerMessage(
          data?.message ?? 'We could not accept the request. Check your details and try again.',
        );
        return;
      }

      // The deletion backend is not connected yet, so a 2xx is not treated as a
      // successful request. Update this branch only when a verified service exists.
      setStatus('error');
      setServerMessage(
        'The request service returned an unexpected response. Do not assume your request was received.',
      );
    } catch {
      setStatus('error');
      setServerMessage(
        'We could not reach the request service. Nothing was submitted. Check your connection and try again.',
      );
    }
  }

  const isSubmitting = status === 'submitting';

  return (
    <div>
      <div
        role="note"
        aria-label="Request service status"
        className="mt-5 flex gap-3 rounded-2xl border border-amber/45 bg-amber/10 p-4"
      >
        <Info size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
        <div className="text-sm leading-relaxed text-ink-soft">
          <p className="font-extrabold text-ink">Request service not connected yet.</p>
          <p className="mt-1">
            This form checks your entries, but the Account Deletion backend has not been configured.
            Submitting will show an error and will not send, store or confirm a request. You can
            remove data stored on your device today using the steps on this page.
          </p>
        </div>
      </div>

      <form noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="mt-6 flex flex-col gap-5">
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="deletion-website">Leave this field empty</label>
          <input
            id="deletion-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="deletion-email" className="field__label">
            Email address
          </label>
          <input
            ref={emailRef}
            id="deletion-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={MAX_EMAIL_LENGTH}
            required
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError('email');
              clearError('confirmEmail');
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? 'deletion-email-error deletion-email-hint' : 'deletion-email-hint'
            }
            className="field__control"
          />
          <p id="deletion-email-hint" className="field__hint">
            Use the email linked to the REED account or cloud data you want deleted, if any.
          </p>
          {errors.email ? (
            <p id="deletion-email-error" className="field__error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="deletion-confirm-email" className="field__label">
            Confirm email address
          </label>
          <input
            ref={confirmRef}
            id="deletion-confirm-email"
            name="confirmEmail"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={MAX_EMAIL_LENGTH}
            required
            placeholder="you@example.com"
            value={confirmEmail}
            onChange={(event) => {
              setConfirmEmail(event.target.value);
              clearError('confirmEmail');
            }}
            aria-invalid={Boolean(errors.confirmEmail)}
            aria-describedby={errors.confirmEmail ? 'deletion-confirm-email-error' : undefined}
            className="field__control"
          />
          {errors.confirmEmail ? (
            <p id="deletion-confirm-email-error" className="field__error">
              {errors.confirmEmail}
            </p>
          ) : null}
        </div>

        <div className="field">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="deletion-details" className="field__label">
              Anything else? <span className="font-semibold text-ink-muted">(optional)</span>
            </label>
            <span className="text-xs font-semibold tabular-nums text-ink-muted" aria-hidden="true">
              {details.length}/{MAX_DETAILS_LENGTH}
            </span>
          </div>
          <textarea
            id="deletion-details"
            name="details"
            rows={3}
            maxLength={MAX_DETAILS_LENGTH}
            placeholder="Tell us which REED build or cloud feature you used, if relevant."
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            className="field__control resize-y"
          />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <input
              ref={acknowledgeRef}
              id="deletion-acknowledge"
              name="acknowledge"
              type="checkbox"
              required
              checked={acknowledge}
              onChange={(event) => {
                setAcknowledge(event.target.checked);
                clearError('acknowledge');
              }}
              aria-invalid={Boolean(errors.acknowledge)}
              aria-describedby={errors.acknowledge ? 'deletion-acknowledge-error' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
            />
            <span>
              I understand that scripts, settings and saved videos stored only on my device are not
              deleted by this request, and that deleting REED data does not cancel a Google Play
              subscription.
            </span>
          </label>
          {errors.acknowledge ? (
            <p id="deletion-acknowledge-error" className="field__error mt-2">
              {errors.acknowledge}
            </p>
          ) : null}
        </div>

        {status === 'unavailable' || status === 'error' ? (
          <div
            role="alert"
            className="flex gap-3 rounded-2xl border border-[#9c3527]/30 bg-[#9c3527]/[0.06] p-4"
          >
            <CircleAlert size={18} className="mt-0.5 shrink-0 text-[#8f2c20]" aria-hidden="true" />
            <div className="text-sm leading-relaxed text-ink-soft">
              <p className="font-extrabold text-ink">
                {status === 'unavailable' ? 'Request service unavailable' : 'Request not sent'}
              </p>
              <p className="mt-1">{serverMessage}</p>
              {status === 'unavailable' ? (
                <p className="mt-2">
                  {supportEmail ? (
                    <>
                      You can email your request to{' '}
                      <a
                        href={`mailto:${supportEmail}?subject=${encodeURIComponent('REED account deletion request')}`}
                        className="font-bold text-forest underline decoration-amber decoration-2 underline-offset-4"
                      >
                        {supportEmail}
                      </a>
                      . Use the same email address you entered above.
                    </>
                  ) : (
                    'No support email is published yet, so there is no email fallback right now. Use the on-device steps on this page to remove local data now.'
                  )}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <button type="submit" disabled={isSubmitting} className="btn btn--primary w-full">
          {isSubmitting ? 'Checking request…' : 'Submit deletion request'}
        </button>

        <p className="text-xs leading-relaxed text-ink-muted">
          This is not a confirmation screen. Until the deletion service is connected, no submission
          from this form creates a deletion ticket.
        </p>
      </form>
    </div>
  );
}
