'use client';

import { useEffect, useState } from 'react';
import styles from './subscriber-dashboard.module.css';

const endpoint = '/api/admin/website/guide-signups';
const dates = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', dateStyle: 'medium' });

function formatDate(value) {
  return value ? dates.format(new Date(value)) : '—';
}

function activity(row) {
  return row.first_requested_at ? (row.updates_opt_in_at ? 'Guide and updates' : 'Guide only') : 'Updates only';
}

export default function WebsiteSignups() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All activity');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setError('');
      try {
        const res = await fetch(endpoint + '?format=json', { cache: 'no-store', signal: controller.signal });
        if (res.status === 401) throw new Error('Your session expired. Refresh the dashboard and sign in again.');
        if (!res.ok) throw new Error('Website signups couldn’t be loaded. Please try again.');
        setRows((await res.json()).rows);
      } catch (error) {
        if (!controller.signal.aborted) setError(error.message);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  const visible = (rows || []).filter((row) => row.email.toLowerCase().includes(search.trim().toLowerCase())
    && (filter === 'All activity' || activity(row) === filter));

  return (
    <section aria-labelledby="website-signups-heading">
      <h2 id="website-signups-heading">Website signups</h2>
      <p>See who requested the Self-Ruqya PDF, who subscribed to website updates, and who did both. This list is separate from book subscribers.</p>
      {error ? <p role="alert">{error} <button className="button button--ghost" onClick={() => setAttempt(attempt + 1)}>Retry</button></p> : null}
      {!rows && !error ? <p role="status">Loading website signups…</p> : null}
      {rows ? <>
        <div className={styles.toolbar}>
          <label>Activity<select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {['All activity', 'Guide and updates', 'Guide only', 'Updates only'].map((item) => <option key={item}>{item}</option>)}
          </select></label>
          <label>Find an email<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search website signups" /></label>
          <a className="button button--primary" href={endpoint + '?list=updates'}>Export mailing list</a>
          <a className="button button--ghost" href={endpoint + '?list=guides'}>Export guide requests</a>
          <a className="button button--ghost" href={endpoint}>Export all website signups</a>
        </div>
        <p className={styles.count}>{visible.length} shown · {rows.length} total · {rows.filter((row) => row.updates_opt_in_at).length} subscribed</p>
        <div className={styles.table}>
          <table>
            <thead><tr><th scope="col">Email</th><th scope="col">Guide requested</th><th scope="col">Subscribed to updates</th><th scope="col">Activity</th></tr></thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.email + ':' + row.guide}>
                  <td>{row.email}</td>
                  <td>{formatDate(row.first_requested_at)}</td>
                  <td>{formatDate(row.updates_opt_in_at)}</td>
                  <td>{activity(row)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <p className={styles.empty}>No website signups match this view.</p>}
        </div>
        <p className={styles.note}>A guide request means a PDF was made available. It doesn’t track whether someone saved or opened it. Use the mailing list export for website emails. The dashboard shows up to 10,000 signups.</p>
      </> : null}
    </section>
  );
}
