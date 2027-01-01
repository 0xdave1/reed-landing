import { NextResponse } from 'next/server';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_DETAILS_LENGTH = 1000;

function fail(message: string, status: number, code: string) {
  return NextResponse.json(
    { ok: false, code, message },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return fail('Send the deletion request as JSON.', 400, 'INVALID_JSON');
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return fail('The deletion request could not be read.', 400, 'INVALID_REQUEST');
  }

  const record = payload as Record<string, unknown>;
  const { email, confirmEmail, acknowledge, website, details } = record;

  if (typeof website === 'string' && website.trim().length > 0) {
    return fail('The request could not be accepted.', 400, 'INVALID_REQUEST');
  }

  if (typeof email !== 'string' || typeof confirmEmail !== 'string') {
    return fail('Enter and confirm your email address.', 400, 'INVALID_EMAIL');
  }

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedConfirmEmail = confirmEmail.trim().toLowerCase();

  if (
    normalizedEmail.length === 0 ||
    normalizedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(normalizedEmail)
  ) {
    return fail('Enter a valid email address.', 400, 'INVALID_EMAIL');
  }

  if (normalizedEmail !== normalizedConfirmEmail) {
    return fail('The email addresses do not match.', 400, 'EMAIL_MISMATCH');
  }

  if (acknowledge !== true) {
    return fail(
      'Confirm that you understand how account and on-device data deletion differ.',
      400,
      'ACKNOWLEDGEMENT_REQUIRED',
    );
  }

  if (details !== undefined && (typeof details !== 'string' || details.length > MAX_DETAILS_LENGTH)) {
    return fail('Additional details must be 1,000 characters or fewer.', 400, 'INVALID_DETAILS');
  }

  // Do not store or forward requests until a verified deletion backend handles
  // identity verification, retention and completion. Reporting 503 is deliberate.
  return fail(
    'Account deletion requests are not connected yet. No request was submitted and nothing was stored.',
    503,
    'DELETION_BACKEND_UNAVAILABLE',
  );
}
