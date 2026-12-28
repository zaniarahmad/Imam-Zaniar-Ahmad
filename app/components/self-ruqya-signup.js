'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from '../upcoming-book/page.module.css';

const filename = 'imam-zaniar-self-ruqya-guide.pdf';

export default function SelfRuqyaSignup() {
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState('');
  const objectUrl = useRef('');
  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (busy || downloadUrl) return;
    const form = new FormData(event.currentTarget);
    const action = event.nativeEvent.submitter?.value || 'download-only';
    setBusy(action);
    setError('');
    try {
      const response = await fetch('/api/guides/self-ruqya', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), action, website: form.get('website') }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || 'Your request could not be completed. Please try again.');
        return;
      }
      if (action === 'subscribe-only') {
        if (!(await response.json()).subscribed) throw new Error();
        setSubscribed(true);
        return;
      }
      if (!response.headers.get('content-type')?.startsWith('application/pdf')) throw new Error();
      objectUrl.current = URL.createObjectURL(await response.blob());
      if (action === 'download-subscribe') setSubscribed(true);
      setDownloadUrl(objectUrl.current);
      const link = document.createElement('a');
      link.href = objectUrl.current;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
    } catch {
      setError('Your request could not be completed. Please try again.');
    } finally {
      setBusy('');
    }
  }

  return (
    <section id="self-ruqya-download" className="ruqya-download" aria-labelledby="self-ruqya-download-title">
      <span className="ruqya-download__label">Free PDF guide</span>
      <h2 id="self-ruqya-download-title">Get the Self-Ruqya Guide</h2>
      <p>Read along in Arabic with the verses and duas. The guide also includes pronunciation, English meanings, and audio links.</p>
      {downloadUrl ? (
        <div className={styles.signupStatus} role="status">
          <p>Your guide is ready. If the download didn’t start, you can save the PDF or open it first.</p>
          {subscribed && <p>You’re also signed up for website updates.</p>}
          <div className="ruqya-download__actions">
            <a className="button button--gold" href={downloadUrl} download={filename}>Save PDF</a>
            <a className="ruqya-download__open" href={downloadUrl} target="_blank" rel="noopener">Open PDF</a>
          </div>
        </div>
      ) : (
        <form className={styles.signupForm} onSubmit={submit} data-clarity-mask="true">
          <label htmlFor="self-ruqya-email">Email address</label>
          <div className={styles.emailRow + ' ruqya-download__email'}>
            <input id="self-ruqya-email" type="email" name="email" autoComplete="email" maxLength={254} required />
            <button type="submit" value="download-subscribe" disabled={Boolean(busy)}>{busy === 'download-subscribe' ? 'Getting your guide…' : 'Get PDF + subscribe'}</button>
          </div>
          <p className={styles.signupNote}>Subscribing signs you up for occasional emails from Imam Zaniar Ahmad about new articles and website resources, not book updates. You can unsubscribe at any time. <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link></p>
          <div className="ruqya-download__alternatives">
            <button type="submit" value="download-only" disabled={Boolean(busy)}>{busy === 'download-only' ? 'Getting your guide…' : 'PDF only'}</button>
            <button type="submit" value="subscribe-only" disabled={Boolean(busy)}>{busy === 'subscribe-only' ? 'Subscribing…' : 'Subscribe without downloading'}</button>
          </div>
          {subscribed && <p className={styles.signupStatus} role="status">You’re signed up for website updates. No PDF was downloaded.</p>}
          <div className={styles.honeypot} aria-hidden="true">
            <label>Leave this field blank<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <p className={styles.signupStatus} role="alert">{error}</p>
        </form>
      )}
    </section>
  );
}
