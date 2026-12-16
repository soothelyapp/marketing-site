/*
  Early-list sign-up proxy. Validates the email shape, forwards { email, source, website }
  to the backend waitlist endpoint with an 8s timeout (Render cold start), and maps
  upstream errors to stable status codes without caching.

  POST /api/waitlist  { email: string, website?: string }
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

  const api = process.env.SOOTHELY_API_URL?.replace(/\/$/, '');
  if (!api) {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }

  try {
    const res = await fetch(`${api}/v1/waitlist`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, source: 'website', website }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (res.status === 400) {
      return Response.json({ error: 'invalid' }, { status: 400 });
    }
    if (!res.ok) {
      return Response.json({ error: 'unavailable' }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
