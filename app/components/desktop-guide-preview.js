'use client';

import { useEffect, useState } from 'react';

export default function DesktopGuidePreview({ pdfPath }) {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 821px)');
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  if (!isDesktop) return null;
  return <div className="contact-guide__viewer"><iframe loading="lazy" src={`${pdfPath}#view=FitH&toolbar=1&navpanes=0`} title="The Simple Nikkah Guide by Imam Zaniar Ahmad" /><p>If the preview is unavailable, select Open Full Guide above.</p></div>;
}
