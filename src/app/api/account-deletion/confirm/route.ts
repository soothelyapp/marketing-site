/*
  Account deletion step 2 proxy. Validates the email shape and 6-digit code, forwards
  { email, code } to the backend endpoint with an 8s timeout (Render cold start), and
  maps upstream statuses without caching. Never logs emails or codes.

  POST /api/account-deletion/confirm  { email: string, code: string }
*/
const FALLBACK_INVALID_CODE_MESSAGE = 'That code is wrong or has expired. Ask for a new one.';

function extractErrorMessage(data: unknown): string {
  if (data && typeof data === 'object') {
    const record = data as { error?: unknown; message?: unknown };
    if (record.error && typeof record.error === 'object') {
      const msg = (record.error as { message?: unknown }).message;
      if (typeof msg === 'string' && msg.trim()) return msg.trim();
    }
    if (typeof record.message === 'string' && record.message.trim()) {
      return record.message.trim();
    }
  }
  return FALLBACK_INVALID_CODE_MESSAGE;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid_code', message: FALLBACK_INVALID_CODE_MESSAGE }, { status: 400 });
  }

  const raw = (body && typeof body === 'object' ? body : {}) as {
    email?: unknown;
    code?: unknown;
  };
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const code = typeof raw.code === 'string' ? raw.code.trim() : '';

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^\d{6}$/.test(code)
  ) {
    return Response.json({ error: 'invalid_code', message: FALLBACK_INVALID_CODE_MESSAGE }, { status: 400 });
  }

  const api = process.env.SOOTHELY_API_URL?.replace(/\/$/, '');
  if (!api) {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }

  try {
    const res = await fetch(`${api}/v1/account-deletion/confirm`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, code }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (res.status === 200) {
      return Response.json({ deleted: true }, { status: 200 });
    }
    if (res.status === 400) {
      let data: unknown = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      return Response.json(
        { error: 'invalid_code', message: extractErrorMessage(data) },
        { status: 400 },
      );
    }
    if (res.status === 429) {
      return Response.json({ error: 'rate_limited' }, { status: 429 });
    }
    return Response.json({ error: 'unavailable' }, { status: 502 });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
