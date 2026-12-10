import { revalidateTag } from 'next/cache';

/*
  Called by the admin after it saves website content (admin /website/[section] → backend
  PATCH /v1/admin/site/:key). Expires the cached site settings at once, so the very next
  visit loads fresh content from the API (the admin promises "live on its next load").

  POST /api/revalidate with header  Authorization: Bearer <REVALIDATE_SECRET>
*/
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  revalidateTag('site', { expire: 0 });
  return Response.json({ ok: true, revalidated: 'site' });
}
