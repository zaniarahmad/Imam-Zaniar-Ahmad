export const BOOK_DASHBOARD_URL = 'https://www.imamzaniarahmad.com/admin/book-subscribers';

export async function bookSignupWeek(sql, now = new Date()) {
  const [week] = await sql`
    WITH calendar AS (
      SELECT date_trunc('week', ${now.toISOString()}::timestamptz AT TIME ZONE 'America/Toronto')::date AS monday
    )
    SELECT to_char(calendar.monday - 7, 'YYYY-MM-DD') AS period_start,
           to_char(calendar.monday - 1, 'YYYY-MM-DD') AS period_last_day,
           counts.imam_zaniar,
           counts.sheikh_alaa
    FROM calendar
    CROSS JOIN LATERAL (
      SELECT count(*) FILTER (WHERE source = 'imam_zaniar')::int AS imam_zaniar,
             count(*) FILTER (WHERE source = 'sheikh_alaa')::int AS sheikh_alaa
      FROM book_signup_sources
      WHERE first_signup >= ((calendar.monday - 7)::timestamp AT TIME ZONE 'America/Toronto')
        AND first_signup < (calendar.monday::timestamp AT TIME ZONE 'America/Toronto')
    ) AS counts
  `;
  return week;
}

function prettyDate(isoDate) {
  return new Intl.DateTimeFormat('en-CA', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(isoDate + 'T00:00:00Z'));
}

export async function sendBookSignupDigest({ sql, from, to, apiKey, now = new Date(), http = fetch }) {
  const week = await bookSignupWeek(sql, now);
  if (week.imam_zaniar === 0 && week.sheikh_alaa === 0) return 'no-new-signups';

  await sql`CREATE TABLE IF NOT EXISTS book_digest_deliveries (
    period_start date PRIMARY KEY,
    sent_at timestamptz NOT NULL DEFAULT now()
  )`;
  const previous = await sql`SELECT 1 FROM book_digest_deliveries WHERE period_start = ${week.period_start}::date`;
  if (previous.length) return 'already-sent';

  const period = prettyDate(week.period_start) + ' – ' + prettyDate(week.period_last_day);
  const response = await http('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'happily-ever-after-weekly/' + week.period_start,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: 'Happily Ever After — weekly book signups (' + period + ')',
      text: [
        'New book signups · ' + period + ' (Toronto time)',
        '',
        'Imam Zaniar’s website: ' + week.imam_zaniar,
        'Sheikh Alaa’s website: ' + week.sheikh_alaa,
        '',
        'These are first signups on each website. Someone who first signed up on both can appear in both counts.',
        'Private subscriber dashboard: ' + BOOK_DASHBOARD_URL,
      ].join('\n'),
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    if (response.body) await response.body.cancel().catch(() => {});
    throw new Error('Mail provider returned HTTP ' + response.status);
  }
  const receipt = await response.json();
  if (typeof receipt.id !== 'string' || !receipt.id) throw new Error('Mail provider did not confirm acceptance');
  await sql`INSERT INTO book_digest_deliveries (period_start) VALUES (${week.period_start}::date)
    ON CONFLICT (period_start) DO NOTHING`;
  return 'sent';
}
