'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from '../upcoming-book/page.module.css';

const filename = 'imam-zaniar-self-ruqya-guide.pdf';

export default function SelfRuqyaSignup() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const objectUrl = useRef('');
  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (busy || downloadUrl) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/guides/self-ruqya', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), updates: form.has('updates'), website: form.get('website') }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || 'The guide could not be downloaded. Please try again.');
        return;
      }
      if (!response.headers.get('content-type')?.startsWith('application/pdf')) throw new Error();
      objectUrl.current = URL.createObjectURL(await response.blob());
      setDownloadUrl(objectUrl.current);
      const link = document.createElement('a');
      link.href = objectUrl.current;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
    } catch {
      setError('The guide could not be downloaded. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="self-ruqya-download" className="ruqya-download" aria-labelledby="self-ruqya-download-title">
      <span className="ruqya-download__label">Free PDF guide</span>
      <h2 id="self-ruqya-download-title">Get the Self-Ruqya Guide</h2>
      <p>Enter your email to download the guide right away.</p>
      {downloadUrl ? (
        <div className={styles.signupStatus} role="status">
          <p>Your guide is ready. If the download didn’t start, you can save the PDF or open it first.</p>
          <div className="ruqya-download__actions">
            <a className="button button--gold" href={downloadUrl} download={filename}>Save PDF</a>
            <a className="ruqya-download__open" href={downloadUrl} target="_blank" rel="noopener">Open PDF</a>
          </div>
        </div>
      ) : (
        <form className={styles.signupForm} onSubmit={submit} data-clarity-mask="true">
          <label htmlFor="self-ruqya-email">Email address</label>
          <div className={styles.emailRow}>
            <input id="self-ruqya-email" type="email" name="email" autoComplete="email" maxLength={254} required />
            <button type="submit" disabled={busy}>{busy ? 'Getting your guide…' : 'Download free PDF'}</button>
          </div>
          <label className={styles.consent}>
            <input type="checkbox" name="updates" />
            <span>Send me occasional updates from Imam Zaniar Ahmad’s website. (Optional)</span>
          </label>
          <p className={styles.signupNote}>We save your email to record the guide request. This does not sign you up for book updates. <Link href="/privacy">Privacy policy</Link></p>
          <div className={styles.honeypot} aria-hidden="true">
            <label>Leave this field blank<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <p className={styles.signupStatus} role="alert">{error}</p>
        </form>
      )}
    </section>
  );
}
