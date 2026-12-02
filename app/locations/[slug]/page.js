import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import ExpandableText from '../../components/expandable-text';
import Icon from '../../components/ui-icon';
import { buildMetadata } from '../../../lib/metadata';
import { siteContent } from '../../../lib/site-content';

export function generateStaticParams() {
  return siteContent.locationPages.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  const location = siteContent.locationPages.find(({ slug }) => slug === params.slug);

  if (!location) {
    return buildMetadata({ title: 'Service Area Not Found', path: '/locations' });
  }

  return buildMetadata({
    title: location.seoTitle || location.title,
    description: location.description,
    path: `/locations/${location.slug}`,
    absoluteTitle: location.absoluteSeoTitle || false,
  });
}

export default function LocationPage({ params }) {
  const location = siteContent.locationPages.find(({ slug }) => slug === params.slug);

  if (!location) notFound();

  const pageUrl = `${siteContent.siteUrl}/locations/${location.slug}`;
  const faqSchema = location.faqs?.length
    ? {
        '@type': 'FAQPage',
        mainEntity: location.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }
    : null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteContent.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${siteContent.siteUrl}/locations` },
          { '@type': 'ListItem', position: 3, name: location.region, item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: location.title,
        description: location.description,
        url: pageUrl,
        provider: { '@id': `${siteContent.siteUrl}/#person` },
        serviceType: 'Religious Nikah and Ontario marriage officiation',
        areaServed: location.areas.map((name) => ({ '@type': 'City', name })),
      },
      ...(faqSchema ? [faqSchema] : []),
    ],
  };

  return (
    <div className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="page-hero">
        <span className="eyebrow">{location.region}</span>
        <h1>{location.title}</h1>
        <p className="section-lead">{location.intro}</p>
        <div className="content-actions">
          <Link className="button button--primary" href="/contact">
            Request Your Nikah Date
          </Link>
          <Link className="button button--ghost" href="/nikah">
            View Nikah Options
          </Link>
        </div>
      </section>

      {['toronto-gta', 'mississauga-brampton'].includes(location.slug) ? (
        <section className="section section--compact" aria-labelledby="ceremony-approach-title">
          <div className="section-heading section-heading--editorial">
            <div>
              <span className="eyebrow">Your Ceremony, Thoughtfully Led</span>
              <h2 id="ceremony-approach-title">A Warm, Meaningful Nikkah for Everyone in the Room</h2>
            </div>
            <p className="section-lead">In {location.slug === 'toronto-gta' ? 'Toronto and the GTA' : 'Mississauga and Brampton'}, your Nikah can be joyful, welcoming, and firmly rooted in Islamic principles.</p>
          </div>
          <div className="about-hero__bio">
            <p>Some couples worry that their ceremony will feel overly serious or turn to controversial topics. Imam Zaniar takes a different approach: a lighthearted reminder focused on giving the bride and groom practical keys to a beautiful marriage, rather than an uncomfortable lecture.</p>
            <p>The reminder is delivered in English, with Quranic verses and hadith recited in Arabic and their meaning explained in English. Whether guests are Muslim, of another faith, or have different levels of religious familiarity, the aim is for everyone to understand and feel included.</p>
            <p>Through beautiful stories from the life of Prophet Muhammad (peace and blessings be upon him), Imam Zaniar reflects on his kindness to his wives and what couples can learn from his example. The reminder explores the wonder of finding one another, the Quranic image of spouses as garments (libas) for each other, and building a loving friendship rooted in care, protection, and the shared hope of Jannah.</p>
          </div>
          <div className="card-grid card-grid--three">
            <article className="service-card"><h3>English Reminder, Arabic Recitation</h3><p>Accessible explanations keep the message meaningful for mixed-faith families and guests with different levels of religious understanding.</p></article>
            <article className="service-card"><h3>Arabic or Urdu Acceptance</h3><p>For Arab audiences, the offer and acceptance can be conducted in Arabic. Couples who would like the familiar Urdu wording can request “Aap ko qubool hai?” three times.</p></article>
            <article className="service-card"><h3>A Personal Welcome</h3><p>Let Imam Zaniar know the languages your guests speak. He can begin with a greeting in their language, without implying that the full reminder will be delivered in it.</p></article>
          </div>
          <p className="small-copy">Pricing is provided in the booking form. Share your date, venue, and service requirements to plan the next steps.</p>
          <a className="text-link" href={siteContent.contact.nikahBookingForm} target="_blank" rel="noopener noreferrer" data-analytics-lead-type="nikah">View Pricing and Request Your Nikah Date <span aria-hidden="true">&rarr;</span></a>
        </section>
      ) : null}

      <section className="section section--compact">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Services</span>
            <h2>Choose the Ceremony You Need</h2>
          </div>
          <p className="section-lead">
            Book a religious Nikkah (katb kitab), Ontario legal marriage
            officiation, or both services together.
          </p>
        </div>
        <div className="card-grid card-grid--three">
          <article className="service-card">
            <h3>Religious Nikah</h3>
            <p>An Islamic marriage ceremony centred on consent, wali, mahr, and witnesses.</p>
          </article>
          <article className="service-card">
            <h3>Legal Officiation</h3>
            <p>Ontario marriage officiation for couples with the required licence and identification.</p>
          </article>
          <article className="service-card">
            <h3>Both Together</h3>
            <p>The religious ceremony and legal signing coordinated at the same occasion.</p>
          </article>
        </div>
      </section>

      <section className="section section--muted section--compact">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Local Planning</span>
            <h2>{location.planningTitle}</h2>
          </div>
        </div>
        <div className="about-hero__bio">
          {location.planningCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="location-list" aria-label={`Communities served near ${location.region}`}>
          {location.areas.map((area) => <span key={area}>{area}</span>)}
        </div>
      </section>

      {location.venues?.length ? (
        <section className="section section--compact venue-experience" aria-labelledby="venue-experience-title">
          <div className="section-heading section-heading--editorial">
            <div>
              <span className="eyebrow">Past Ceremony Locations</span>
              <h2 id="venue-experience-title">Wedding Venues Served in This Region</h2>
            </div>
            <p className="section-lead">
              Real ceremony settings from the region, paired with genuine Google feedback and Imam Zaniar&apos;s personal venue notes when available.
            </p>
          </div>
          <div className="venue-experience__grid">
            {location.venues.map((venue, venueIndex) => (
              <article className="venue-experience__card" key={venue.name}>
                {venue.image ? (
                  <figure className={`venue-experience__photo${venue.secondaryImage ? ' venue-experience__photo--pair' : ''}`}>
                    <Image
                      src={venue.image}
                      alt={venue.alt}
                      width={venue.imageWidth}
                      height={venue.imageHeight}
                      sizes={venue.secondaryImage ? '(max-width: 720px) 46vw, (max-width: 1100px) 23vw, 16vw' : '(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 31vw'}
                      priority={venueIndex === 0}
                    />
                    {venue.secondaryImage ? (
                      <Image
                        src={venue.secondaryImage}
                        alt={venue.secondaryImageAlt}
                        width={venue.secondaryImageWidth}
                        height={venue.secondaryImageHeight}
                        sizes="(max-width: 720px) 46vw, (max-width: 1100px) 23vw, 16vw"
                      />
                    ) : null}
                  </figure>
                ) : (
                  <div className="venue-experience__photo venue-experience__photo--placeholder">
                    <span>Newmarket, Ontario</span>
                    <strong>{venue.name}</strong>
                    {venue.address ? <small>{venue.address}</small> : null}
                  </div>
                )}
                <div className="venue-experience__body">
                  <span className="venue-experience__city">{venue.city}</span>
                  <h3>{venue.name}</h3>
                  {venue.address ? <address className="venue-experience__address">{venue.address}</address> : null}
                  <p className="venue-experience__caption">{venue.caption}</p>
                  {venue.thoughts ? (
                    <aside className="venue-experience__insight" aria-label={`Imam Zaniar's thoughts on ${venue.name}`}>
                      <span className="venue-experience__insight-label">Imam Zaniar&apos;s Take</span>
                      <ExpandableText>{venue.thoughts}</ExpandableText>
                      {venue.pros?.length || venue.considerations?.length ? (
                        <details className="venue-experience__insight-details">
                          <summary>View Pros &amp; Considerations</summary>
                          <div className="venue-experience__insight-grid">
                            {venue.pros?.length ? (
                              <div>
                                <strong>What Worked Well</strong>
                                <ul>
                                  {venue.pros.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                              </div>
                            ) : null}
                            {venue.considerations?.length ? (
                              <div>
                                <strong>Worth Considering</strong>
                                <ul>
                                  {venue.considerations.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                              </div>
                            ) : null}
                          </div>
                        </details>
                      ) : null}
                    </aside>
                  ) : null}
                  {venue.review ? (
                    <>
                      <blockquote className="venue-experience__review">
                        <div className="venue-experience__stars" aria-label="5 out of 5 stars">★★★★★</div>
                        <ExpandableText>{`“${venue.review.quote}”`}</ExpandableText>
                        <footer>
                          <strong>{venue.review.name}</strong>
                          <span>{venue.review.context}</span>
                        </footer>
                      </blockquote>
                      <a
                        className="text-link venue-experience__review-link"
                        href={siteContent.reviews.googleBusinessProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Google reviews <span aria-hidden="true">&rarr;</span>
                      </a>
                    </>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <p className="venue-experience__note">
            Venue names identify past ceremony locations and do not imply sponsorship or endorsement. Venue notes are personal observations from the event attended and may not reflect every room, package, or current venue feature. Reviews shown are from Imam Zaniar Ahmad&apos;s Google Business Profile.
          </p>
        </section>
      ) : null}

      {location.faqs?.length ? (
        <section className="section section--muted section--compact" aria-labelledby="local-faq-title">
          <div className="section-heading section-heading--editorial">
            <div>
              <span className="eyebrow">Mississauga Nikah FAQ</span>
              <h2 id="local-faq-title">Common Questions from Peel Region Couples</h2>
            </div>
          </div>
          <div className="card-grid card-grid--three">
            {location.faqs.map((item) => (
              <article className="service-card" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section section--compact">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Helpful Next Steps</span>
            <h2>Prepare Before You Book</h2>
          </div>
        </div>
        <div className="content-actions">
          <Link className="text-link" href="/blog/prepare-for-a-nikah-in-ontario">
            Read the Ontario Nikkah preparation guide <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="text-link" href="/testimonials">
            Read Nikah reviews and testimonials <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="text-link" href="/locations">
            View all service areas <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>

      <section className="closing-cta closing-cta--compact">
        <span className="closing-cta__seal" aria-hidden="true"><Icon name="ring" /></span>
        <span className="eyebrow">Check Availability</span>
        <h2>Planning a Nikah in {location.region}?</h2>
        <p>Send the date, venue, and service you need to begin your booking request.</p>
        <div className="content-actions content-actions--center">
          <Link className="button button--primary" href="/contact">Contact Imam Zaniar</Link>
        </div>
      </section>
    </div>
  );
}
