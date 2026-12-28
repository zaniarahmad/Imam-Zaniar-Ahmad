import { bookAdmin } from '../../../../../lib/book-auth.mjs';
import { db, csvCell } from '../../../../../lib/book-store.mjs';
import { prepareGuideTables } from '../../../../../lib/website-guide-store.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

export async function GET(request) {
  try {
    if (!await bookAdmin()) return Response.json({ error: 'Unauthorized' }, { status: 401, headers });
    const params = new URL(request.url).searchParams;
    const list = params.get('list');
    const updatesOnly = list === 'updates';
    const guidesOnly = list === 'guides';
    await prepareGuideTables();
    const sql = db();
    const rows = await sql`SELECT email, guide, first_requested_at, last_requested_at, updates_opt_in_at, consent_version
      FROM website_guide_signups
      WHERE (NOT ${updatesOnly} OR updates_opt_in_at IS NOT NULL)
        AND (NOT ${guidesOnly} OR first_requested_at IS NOT NULL)
      ORDER BY GREATEST(last_requested_at, updates_opt_in_at) DESC, email LIMIT 10000`;
    if (params.get('format') === 'json') return Response.json({ rows, limit: 10000 }, { headers });
    const csv = [
      ['Email', 'Guide', 'First requested', 'Last requested', 'Website updates opt-in date', 'Consent version'],
      ...rows.map((row) => [row.email, row.guide, row.first_requested_at, row.last_requested_at, row.updates_opt_in_at, row.consent_version]),
    ].map((row) => row.map(csvCell).join(',')).join('\r\n');
    const filename = updatesOnly ? 'website-mailing-list.csv' : guidesOnly ? 'website-guide-requests.csv' : 'website-signups.csv';
    return new Response('\uFEFF' + csv, { headers: {
      ...headers,
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="' + filename + '"',
    } });
  } catch {
    console.error('Website signup dashboard could not load its list');
    return Response.json({ error: 'Website signups are temporarily unavailable.' }, { status: 503, headers });
  }
}
