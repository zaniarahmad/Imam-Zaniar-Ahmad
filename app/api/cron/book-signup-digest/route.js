import { db, equalSecret } from '../../../../lib/book-store.mjs';
import { sendBookSignupDigest } from '../../../../lib/book-signup-digest.mjs';

export const dynamic = 'force-dynamic';
const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !equalSecret(request.headers.get('authorization'), 'Bearer ' + secret)) {
    return new Response('Unauthorized', { status: 401, headers: privateHeaders });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.BOOK_DIGEST_FROM?.trim();
  const to = process.env.BOOK_DIGEST_TO?.trim();
  if (process.env.VERCEL_ENV !== 'production' || !apiKey || !from || !to) {
    console.warn('Book signup digest is inactive until production email settings are configured');
    return new Response(null, { status: 204, headers: privateHeaders });
  }

  try {
    const status = await sendBookSignupDigest({ sql: db(), apiKey, from, to });
    console.info('Book signup digest:', status);
    return Response.json({ status }, { headers: privateHeaders });
  } catch {
    console.error('Book signup digest could not be completed');
    return new Response('Digest unavailable', { status: 503, headers: privateHeaders });
  }
}
