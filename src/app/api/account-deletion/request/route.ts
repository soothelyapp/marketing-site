/*
  Account deletion step 1 proxy. Validates the email shape, forwards { email } to the
  backend endpoint with an 8s timeout (Render cold start), and maps upstream statuses
  without caching. Never logs emails.

  POST /api/account-deletion/request  { email: string, website?: string }
*/
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  const raw = (body && typeof body === 'object' ? body : {}) as {
    email?: unknown;
    website?: unknown;
  };
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';

  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  // Honeypot triggered: reply neutrally without forwarding.
  if (website) {
    return Response.json({ sent: true }, { status: 202 });
  }

  const api = process.env.SOOTHELY_API_URL?.replace(/\/$/, '');
  if (!api) {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }

  try {
    const res = await fetch(`${api}/v1/account-deletion/request`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (res.status === 202 || res.status === 200) {
      return Response.json({ sent: true }, { status: 202 });
    }
    if (res.status === 400) {
      return Response.json({ error: 'invalid' }, { status: 400 });
    }
    if (res.status === 429) {
      return Response.json({ error: 'rate_limited' }, { status: 429 });
    }
    return Response.json({ error: 'unavailable' }, { status: 502 });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
