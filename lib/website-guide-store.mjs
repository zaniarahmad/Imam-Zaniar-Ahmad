import { createHmac } from 'node:crypto';
import { db } from './book-store.mjs';

const guide = 'self-ruqya';
const consentVersion = 'website-updates-2026-12-28';
let migration;

export function prepareGuideTables() {
  if (!migration) {
    const sql = db();
    migration = sql.transaction([
      sql`SELECT pg_advisory_xact_lock(612281907259804)`,
      sql`CREATE TABLE IF NOT EXISTS website_guide_signups (
        email text NOT NULL,
        guide text NOT NULL,
        first_requested_at timestamptz NOT NULL DEFAULT now(),
        last_requested_at timestamptz NOT NULL DEFAULT now(),
        updates_opt_in_at timestamptz,
        consent_version text,
        PRIMARY KEY (email, guide)
      )`,
      sql`CREATE TABLE IF NOT EXISTS website_guide_rate_limits (
        key text NOT NULL,
        bucket bigint NOT NULL,
        hits integer NOT NULL DEFAULT 1,
        PRIMARY KEY (bucket, key)
      )`,
    ]).catch((error) => {
      migration = undefined;
      throw error;
    });
  }
  return migration;
}

export async function isGuideRateLimited(request) {
  const secret = process.env.BOOK_SIGNING_SECRET;
  if (!secret) throw new Error('Request limiter is not configured');
  const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || '';
  const key = createHmac('sha256', secret).update('website-guide:' + ip.split(',')[0].trim()).digest('hex');
  const bucket = Math.floor(Date.now() / 600000);
  const sql = db();
  const [rows] = await sql.transaction([
    sql`INSERT INTO website_guide_rate_limits (key,bucket) VALUES (${key},${bucket})
      ON CONFLICT(bucket,key) DO UPDATE SET hits=website_guide_rate_limits.hits+1 RETURNING hits`,
    sql`DELETE FROM website_guide_rate_limits WHERE bucket < ${bucket - 144}`,
  ]);
  return rows[0].hits > 12;
}

export async function recordGuideRequest(email, updates) {
  const sql = db();
  const rows = await sql`INSERT INTO website_guide_signups (email, guide, updates_opt_in_at, consent_version)
    VALUES (${email}, ${guide}, CASE WHEN ${updates} THEN now() END, ${updates ? consentVersion : null})
    ON CONFLICT (email, guide) DO UPDATE SET last_requested_at=now(),
      updates_opt_in_at=COALESCE(EXCLUDED.updates_opt_in_at, website_guide_signups.updates_opt_in_at),
      consent_version=COALESCE(EXCLUDED.consent_version, website_guide_signups.consent_version)
    RETURNING 1 AS saved`;
  if (rows[0]?.saved !== 1) throw new Error('Guide request was not saved');
}
