'use client';

import { useState } from 'react';

export default function ContactGuide({ pdfPath }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="contact-guide" id="nikkah-guide" aria-labelledby="contact-guide-title">
      <div>
        <span className="eyebrow">Free Wedding Resource</span>
        <h2 id="contact-guide-title">The Simple Nikkah Guide</h2>
        <p>Prepare for your ceremony with Imam Zaniar Ahmad’s free guide.</p>
      </div>
      <div className="content-actions">
        <button type="button" className="button button--primary" aria-expanded={isOpen} aria-controls="contact-guide-viewer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close Preview' : 'View Guide Here'}
        </button>
        <a className="button button--ghost" href={pdfPath} target="_blank" rel="noopener noreferrer">Open Guide</a>
        <a className="button button--gold" href={pdfPath} download="nikah-guide.pdf">Download Guide</a>
      </div>
      {isOpen ? (
        <div id="contact-guide-viewer" className="contact-guide__viewer">
          <iframe src={`${pdfPath}#view=FitH&toolbar=1&navpanes=0`} title="The Simple Nikkah Guide by Imam Zaniar Ahmad" />
          <p>If your device cannot display the PDF, use Open Guide or Download Guide above.</p>
        </div>
      ) : null}
    </section>
  );
}
