export default function ContactGuide({ pdfPath }) {
  return (
    <section className="contact-guide" id="nikkah-guide" aria-labelledby="contact-guide-title">
      <div>
        <span className="eyebrow">Free Wedding Resource</span>
        <h2 id="contact-guide-title">The Simple Nikkah Guide</h2>
        <p>Prepare for your ceremony with Imam Zaniar Ahmad’s free guide.</p>
      </div>
      <div className="content-actions">
        <a className="button button--primary" href={pdfPath} target="_blank" rel="noopener noreferrer">Open Full Guide</a>
      </div>
        <div id="contact-guide-viewer" className="contact-guide__viewer">
          <iframe loading="lazy" src={`${pdfPath}#view=FitH&toolbar=1&navpanes=0`} title="The Simple Nikkah Guide by Imam Zaniar Ahmad" />
          <p>If the preview is unavailable on your device, select Open Full Guide above.</p>
        </div>
    </section>
  );
}
