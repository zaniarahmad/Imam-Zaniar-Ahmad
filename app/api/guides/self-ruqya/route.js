import { get } from '@vercel/blob';
import { prepareGuideTables, isGuideRateLimited, recordGuideRequest } from '../../../../lib/website-guide-store.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const filename = 'imam-zaniar-self-ruqya-guide.pdf';
const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

function fail(error, status, headers = {}) {
  return Response.json({ error }, { status, headers: { ...privateHeaders, ...headers } });
}

function allowedOrigin(origin) {
  if (origin === 'https://www.imamzaniarahmad.com' || origin === 'https://imamzaniarahmad.com') return true;
  if (process.env.VERCEL_ENV === 'preview' && [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].filter(Boolean).some((host) => origin === 'https://' + host)) return true;
  return process.env.NODE_ENV === 'development' && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin || '');
}

export async function POST(request) {
  if (!allowedOrigin(request.headers.get('origin'))) return fail('Please use the guide form on this website.', 403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) return fail('Invalid request.', 415);
  if (Number(request.headers.get('content-length')) > 4096) return fail('Invalid request.', 413);

  let payload;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let json = '';
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return fail('Invalid request.', 413);
      }
      json += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(json + decoder.decode());
  } catch {
    return fail('Invalid request.', 400);
  }
  if (!payload || typeof payload.email !== 'string' || payload.website) return fail('Enter a valid email address.', 400);
  const email = payload.email.trim().toLowerCase();
  if (email.length > 254 || !/^[a-z0-9.!#$%&'*+\/=?^_\x60{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/.test(email)) {
    return fail('Enter a valid email address.', 400);
  }
  const legacy = payload.action === undefined;
  if (!legacy && !['download-subscribe', 'download-only', 'subscribe-only'].includes(payload.action)) {
    return fail('Choose a download or subscribe option.', 400);
  }
  const download = payload.action !== 'subscribe-only';
  const updates = legacy ? payload.updates === true : payload.action !== 'download-only';

  let stage = 'database';
  let file;
  try {
    await prepareGuideTables();
    if (await isGuideRateLimited(request)) return fail('Too many requests. Please try again in a few minutes.', 429, { 'Retry-After': '600' });
    if (download) {
      stage = 'private storage';
      file = await get(filename, { access: 'private', useCache: false });
      if (!file || file.statusCode !== 200 || file.blob.contentType !== 'application/pdf') throw new Error('Guide is unavailable');
    }
    stage = 'save signup';
    await recordGuideRequest(email, { download, updates, legacy });

    if (!download) return Response.json({ subscribed: true }, { headers: privateHeaders });

    return new Response(file.stream, { headers: {
      ...privateHeaders,
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="' + filename + '"',
      'X-Content-Type-Options': 'nosniff',
    } });
  } catch {
    if (file?.stream) await file.stream.cancel().catch(() => {});
    console.error('Self-ruqya guide download unavailable:', stage);
    return fail(download ? 'The guide is temporarily unavailable. Please try again shortly.' : 'Website signup is temporarily unavailable. Please try again shortly.', 503);
  }
}
