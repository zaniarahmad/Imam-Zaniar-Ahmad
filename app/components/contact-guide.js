import Link from 'next/link';
import DesktopGuidePreview from './desktop-guide-preview';

export default function ContactGuide({ pdfPath }) {
  return (
    <section className="contact-guide" id="nikkah-guide" aria-labelledby="contact-guide-title">
      <div>
        <span className="eyebrow">Free Wedding Resource</span>
        <h2 id="contact-guide-title">The Simple Nikkah Guide</h2>
        <p>Prepare for your ceremony with Imam Zaniar Ahmad’s free guide.</p>
      </div>
      <div className="contact-guide__mobile">
        <ul><li>Islamic ceremony requirements</li><li>Ontario legal requirements</li><li>What to prepare before your Nikkah</li></ul>
        <Link className="button button--primary" href="/nikah#guide-preview">Read Mobile-Friendly Guide</Link>
      </div>
      <div className="content-actions">
        <a className="button button--primary" href={pdfPath} target="_blank" rel="noopener noreferrer">Open Full Guide</a>
      </div>
      <DesktopGuidePreview pdfPath={pdfPath} />
    </section>
  );
}
