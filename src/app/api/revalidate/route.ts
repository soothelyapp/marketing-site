import { revalidateTag } from 'next/cache';

/*
  Called by the admin after it saves website content (admin /website/[section] → backend
  PATCH /v1/admin/site/:key). Marks the cached site settings stale; the next visit serves the
  current page while fresh content loads, and every visit after that sees the change.

  POST /api/revalidate with header  Authorization: Bearer <REVALIDATE_SECRET>
*/
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  revalidateTag('site', 'max');
  return Response.json({ ok: true, revalidated: 'site' });
}
