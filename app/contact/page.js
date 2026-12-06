import Image from 'next/image';
import Link from 'next/link';

import Icon from '../components/ui-icon';
import { buildMetadata } from '../../lib/metadata';
import { siteContent } from '../../lib/site-content';

const certificateImage =
  '/images/nikah/free-nikkah-nama-islamic-certificate-imam-zaniar-ahmad.png';

export const metadata = buildMetadata({
  title: 'Contact and Book Imam Zaniar Ahmad',
  description:
    'Use the Nikkah booking form or call and text Imam Zaniar Ahmad for Islamic weddings, lectures, and fundraising across Ontario.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <section className="page-hero page-hero--with-media contact-hero">
        <div className="page-hero__copy">
          <span className="eyebrow">Contact and Booking</span>
          <h1>Choose the Right Way to Reach Imam Zaniar</h1>
          <a className="contact-hero__down" href="#contact-options" aria-label="Jump to Nikah booking and lecture contact options">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7" /></svg>
          </a>
        </div>
        <figure className="page-hero__media page-hero__media--landscape">
          <Image
            src="/images/imam-zaniar/imam-zaniar-contact-signing.webp"
            alt="Imam Zaniar Ahmad guiding a groom through Nikkah documents"
            width={960}
            height={834}
            priority
            quality={70}
            sizes="(max-width: 820px) 92vw, 40vw"
          />
          <figcaption>Choose your service below to use the correct booking method.</figcaption>
        </figure>
      </section>

      <section id="contact-options" className="contact-route-grid" aria-label="Ways to contact Imam Zaniar Ahmad">
        <article className="contact-route contact-route--nikah">
          <div className="contact-route__top">
            <span className="contact-route__icon"><Icon name="form" /></span>
            <p className="card-meta">Nikah and Marriage Officiation</p>
            <span className="contact-route__number">01</span>
          </div>
          <h2><a className="contact-route__title-link" href={siteContent.contact.nikahBookingForm} target="_blank" rel="noopener noreferrer" data-analytics-lead-type="nikah">Book a Nikah</a></h2>
          <p>
            Use the booking form for a religious Nikah, Ontario
            legal marriage officiation, or both services together.
          </p>
          <div className="contact-route__footer contact-route__footer--nikah">
            <div className="response-time-badge">
              <Icon name="clock" />
              <span>
                <small>Guaranteed</small>
                {siteContent.contact.nikahResponseTime}
              </span>
            </div>
            <a
              className="button button--cream"
              href={siteContent.contact.nikahBookingForm}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-lead-type="nikah"
            >
              <Icon name="form" /> Book a Nikah
            </a>
          </div>
          <div className="contact-route__direct contact-route__direct--nikah">
            <a
              className="contact-route__phone contact-route__phone--light"
              href={siteContent.contact.phoneHref}
              data-analytics-lead-type="nikah"
            >
              {siteContent.contact.phoneDisplay}
            </a>
            <div className="content-actions">
              <a
                className="button button--gold"
                href={siteContent.contact.phoneHref}
                data-analytics-lead-type="nikah"
              >
                <Icon name="phone" /> Call
              </a>
              <a
                className="button button--outline-light"
                href={siteContent.contact.smsHref}
                data-analytics-lead-type="nikah"
              >
                <Icon name="message" /> Text
              </a>
            </div>
          </div>
        </article>

        <article className="contact-route contact-route--lectures">
          <div className="contact-route__top">
            <span className="contact-route__icon"><Icon name="phoneMessage" /></span>
            <p className="card-meta">Lectures and Fundraising</p>
            <span className="contact-route__number">02</span>
          </div>
          <h2>Call or Text</h2>
          <p>
            For khutbahs, lectures, workshops, mosque fundraising, charity
            appeals, and community events.
          </p>
          <div className="contact-route__footer contact-route__footer--lectures">
            <a
              className="contact-route__phone"
              href={siteContent.contact.phoneHref}
              data-analytics-lead-type="speaking"
            >
              {siteContent.contact.phoneDisplay}
            </a>
            <div className="content-actions">
              <a
                className="button button--primary"
                href={siteContent.contact.phoneHref}
                data-analytics-lead-type="speaking"
              >
                <Icon name="phone" /> Call
              </a>
              <a
                className="button button--ghost"
                href={siteContent.contact.smsHref}
                data-analytics-lead-type="speaking"
              >
                <Icon name="message" /> Text
              </a>
            </div>
          </div>
          <p className="phone-channel-note">
            <Icon name="phone" />
            {siteContent.contact.phoneOnlyNote}
          </p>
        </article>

        <article className="contact-route contact-route--general">
          <div className="contact-route__top">
            <a className="contact-route__icon instagram-colour" href={siteContent.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="View Imam Zaniar on Instagram"><Icon name="instagram" /></a>
            <p className="card-meta">Learn More About Imam Zaniar</p>
            <span className="contact-route__number">03</span>
          </div>
          <h2><a className="contact-route__title-link" href={siteContent.contact.instagram} target="_blank" rel="noopener noreferrer">Connect on Instagram</a></h2>
          <p>
            Explore reminders, community work, lectures, and updates from Imam
            Zaniar.
          </p>
          <a
            className="button button--primary"
            href={siteContent.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Instagram
          </a>
        </article>
      </section>

      <section
        id="nikkah-certificate"
        className="contact-certificate"
        aria-labelledby="free-nikkah-certificate-title"
      >
        <div className="contact-certificate__copy">
          <span className="eyebrow">Included with Nikah Bookings</span>
          <h2 id="free-nikkah-certificate-title">
            Free Nikkah Nama Islamic Certificate
          </h2>
          <p>
            A complimentary decorative Islamic marriage certificate printed on
            sturdy legal-size cardstock, brought to your Nikkah
            ceremony and filled out on the day so your family has a beautiful
            keepsake from the occasion.
          </p>
        </div>
        <div className="contact-certificate__visual">
          <a
            className="contact-certificate__preview"
            href="#nikkah-certificate-modal"
            aria-label="View the free Nikkah Nama Islamic certificate in a full-screen preview"
          >
            <Image
              src={certificateImage}
              alt="Free Nikkah Nama Islamic certificate provided by Imam Zaniar Ahmad for Nikkah bookings"
              width={902}
              height={1490}
              sizes="(max-width: 820px) 34vw, 220px"
            />
          </a>
          <a className="button button--ghost" href="#nikkah-certificate-modal">
            View Certificate Full Screen
          </a>
        </div>
      </section>

      <aside
        id="nikkah-certificate-modal"
        className="certificate-modal"
        aria-labelledby="certificate-modal-title"
        role="dialog"
        aria-modal="true"
      >
        <a
          className="certificate-modal__backdrop"
          href="#nikkah-certificate"
          aria-label="Close certificate preview"
        />
        <div className="certificate-modal__panel">
          <div className="certificate-modal__top">
            <h2 id="certificate-modal-title">Certificate Preview</h2>
            <a
              className="certificate-modal__close"
              href="#nikkah-certificate"
              aria-label="Close certificate preview"
            >
              Close
            </a>
          </div>
          <Image
            src={certificateImage}
            alt="Full preview of the free Nikkah Nama Islamic certificate provided by Imam Zaniar Ahmad for Nikah ceremonies"
            width={902}
            height={1490}
            sizes="92vw"
          />
        </div>
      </aside>

      <section className="contact-prep">
        <div className="contact-prep__heading">
          <span className="eyebrow eyebrow--light">Before You Reach Out</span>
          <h2>Have the Essential Details Ready</h2>
        </div>
        <div className="contact-prep__items">
          <article>
            <span><Icon name="ring" /></span>
            <h3>For a Nikah</h3>
            <p>
              Have the date, city, venue, and whether you need a religious
              Nikkah ceremony, Ontario legal officiation, or both.
            </p>
          </article>
          <article>
            <span><Icon name="microphone" /></span>
            <h3>For a Lecture</h3>
            <p>
              Share the organization, date, audience, location, format, and
              preferred topic when you call or text.
            </p>
          </article>
          <article>
            <span><Icon name="gift" /></span>
            <h3>For Fundraising</h3>
            <p>
              Include the organization, campaign purpose, event date, audience,
              fundraising goal, and requested format.
            </p>
          </article>
        </div>
      </section>

      <section className="closing-cta closing-cta--compact">
        <span className="closing-cta__seal" aria-hidden="true"><Icon name="book" /></span>
        <span className="eyebrow">Learn Before Booking</span>
        <h2>Explore the Services First</h2>
        <p>
          Review the Nikah and lecture pages if you are still
          deciding which service or contact method fits your plans.
        </p>
        <div className="content-actions content-actions--center">
          <Link className="button button--primary" href="/nikah">
            Explore Nikah Services
          </Link>
          <Link className="button button--quiet" href="/lectures">
            Explore Lectures and Fundraising
          </Link>
          <Link className="button button--quiet" href="/locations">
            View Service Areas
          </Link>
        </div>
      </section>
    </div>
  );
}
