import Image from 'next/image';
import Link from 'next/link';

import Icon from './components/ui-icon';
import OntarioServiceMap from './components/ontario-service-map';
import ProjectShowcase from './components/project-showcase';
import { buildMetadata } from '../lib/metadata';
import { siteContent } from '../lib/site-content';

export const metadata = buildMetadata({
  title: 'Nikah Imam Ontario | Toronto, Mississauga & Niagara',
  description:
    'Book Imam Zaniar Ahmad for religious Nikah ceremonies and legal Ontario marriage officiation in Toronto, Mississauga, Hamilton, Niagara Falls, and the GTA.',
  path: '/',
  absoluteTitle: true,
});

const nikahOptions = [
  {
    icon: 'ring',
    label: 'Religious Service',
    title: 'Religious Nikah',
    description:
      'An Islamic marriage ceremony centred on consent, the wali, mahr, witnesses, and a meaningful beginning.',
    cta: 'Book a Religious Nikah',
  },
  {
    icon: 'document',
    label: 'Legal Service',
    title: 'Ontario Legal Officiation',
    description:
      'Legal marriage officiation for couples who have the required Ontario marriage licence and documents.',
    cta: 'Book Legal Officiation',
  },
  {
    icon: 'layers',
    label: 'Combined Service',
    title: 'Nikah and Legal Officiation',
    description:
      'The religious ceremony and Ontario legal officiation thoughtfully coordinated for the same occasion.',
    cta: 'Book Both Services',
  },
];

export default function Home() {
  return (
    <div className="page-shell home-page">
      <section className="hero hero--home">
        <div className="hero__copy">
          <span className="eyebrow eyebrow--light">Imam Zaniar Ahmad</span>
          <h1>Nikah Imam Serving Toronto to Niagara</h1>
          <p className="hero__lead">
            Religious Nikkah ceremonies and legal Ontario marriage officiation
            in Toronto, Mississauga, Hamilton, Niagara Falls, and nearby
            communities.
          </p>

          <div className="hero-actions">
            <Link
              className="button button--burgundy"
              href="/contact"
            >
              Book a Nikah
            </Link>
            <Link className="button button--gold" href="/nikah">
              Explore Nikah Services
            </Link>
            <Link className="button button--gold" href="/lectures">
              Speaking &amp; Fundraising
            </Link>
          </div>
          <p className="hero-response-note">
            <Icon name="clock" />
            <strong>{siteContent.contact.nikahResponseTime}</strong>
          </p>

          <div className="hero__secondary-actions">
            <Link className="hero-guide-cta" href="/nikah#guide-preview" aria-label="Read The Simple Nikkah Guide, a free wedding resource">
              <span>Free Nikkah Guide</span>
              <svg className="hero-guide-cta__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <div
            className="hero__acceptance"
            aria-label="Nikah acceptance wording in Arabic, Urdu, transliteration, and English"
          >
            <span className="hero__acceptance-arabic" lang="ar" dir="rtl">
              قَبِلْتُ زَوَاجَهَا
            </span>
            <span className="hero__acceptance-urdu" lang="ur" dir="rtl">
              آپ کو قبول ہے
            </span>
            <span className="hero__acceptance-transliteration" lang="ur-Latn">
              Aap ko qubool hai
            </span>
            <span className="hero__acceptance-english" lang="en">
              “I accept”
            </span>
          </div>

          <div className="hero__portrait" aria-label="Portrait of Imam Zaniar Ahmad">
            <div className="hero__arch" aria-hidden="true" />
            <Image
              src={siteContent.heroImage}
              alt="Imam Zaniar Ahmad holding Ontario marriage documents at an outdoor Nikah ceremony"
              width={1206}
              height={1478}
              priority
              fetchPriority="high"
              quality={68}
              sizes="(max-width: 820px) 88vw, 30vw"
              className="hero-photo"
            />
            <div className="hero__caption">
              <span>Ontario</span>
              <strong>Registered Marriage Officiant</strong>
            </div>
          </div>
        </div>

        <div className="hero__credentials" aria-label="Nikah service options">
          <div>
            <span>01</span>
            <p>Religious Nikah Ceremony</p>
          </div>
          <div>
            <span>02</span>
            <p>Ontario Legal Officiation</p>
          </div>
          <div>
            <span>03</span>
            <p>Both Services Together</p>
          </div>
        </div>
      </section>

      <section className="section section--compact section--service-choice">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Nikah Services</span>
            <h2>Choose the Service You Need</h2>
          </div>
          <p className="section-lead">
            Know exactly what you are booking before the wedding day. Choose a
            religious ceremony, legal Ontario officiation, or both.
          </p>
        </div>

        <div className="service-path-grid">
          {nikahOptions.map((option) => (
            <Link
              className="service-path service-path--link"
              href="/contact"
              aria-label={option.cta}
              key={option.title}
            >
              <div className="card-icon-row">
                <span className="home-service-icon" aria-hidden="true">
                  <Image src={`/images/icons/nikah-${option.icon}-3d.webp`} alt="" width={96} height={96} sizes="96px" />
                </span>
                <span className="card-meta">{option.label}</span>
              </div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <span className="text-link">
                {option.cta} <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--compact mission-feature">
        <div className="mission-feature__media">
          <Image
            src={siteContent.photos.communityEvent}
            alt="Imam Zaniar Ahmad serving at a Muslim community gathering"
            width={1448}
            height={1086}
            sizes="(max-width: 820px) 92vw, 48vw"
            className="mission-feature__main-image"
          />
          <Image
            src={siteContent.photos.portrait}
            alt="Portrait of Imam Zaniar Ahmad"
            width={1206}
            height={1502}
            sizes="(max-width: 540px) 38vw, 16vw"
            className="mission-feature__accent-image"
          />
        </div>

        <div className="mission-feature__copy">
          <span className="eyebrow">About Imam Zaniar</span>
          <h2>A Mission Grounded in Faith and Service</h2>
          <p>
            Imam Zaniar Ahmad is a Canadian Islamic speaker, registered Ontario
            marriage officiant, fundraiser, and community technology entrepreneur.
            He studied Arabic and Islamic Studies at the University of Madinah and
            Quran and Chaplaincy at the College of Masjid Nabawi, and holds an MBA
            in Entrepreneurship.
          </p>
          <p>
            He performs Nikah ceremonies across Ontario, delivers khutbahs,
            lectures, and workshops, and supports Muslim organizations through
            fundraising. He is also a co-founder of Zakah.com, the most detailed
            Zakah calculator and a fundraising platform that has raised millions
            of dollars for non-profits. He is also a co-founder of AutoAjr, an
            initiative that makes charitable giving easier to access. His approach
            is clear, practical, and light-hearted.
          </p>
          <div className="content-actions">
            <Link className="button button--primary" href="/about">
              Learn About Imam Zaniar
            </Link>
            <Link className="button button--ghost" href="/lectures">
              Explore Lectures &amp; Fundraising
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--compact section--projects section--projects-featured">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Community Projects</span>
            <h2>Tools Built to Serve</h2>
          </div>
          <div className="section-heading__aside">
            <p className="section-lead">
              Three initiatives co-founded by Imam Zaniar that support Islamic
              services, Zakah education, and charitable giving.
            </p>
            <Link className="section-link" href="/projects">
              View All Projects <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <ProjectShowcase compact />
      </section>

      <section className="section section--compact section--locations">
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Service Areas</span>
            <h2>Serving Communities Across Ontario</h2>
          </div>
          <p className="section-lead">
            Serving Toronto, Peel–Halton, Hamilton–Waterloo, and Niagara–Brant.
            Nikah ceremonies outside Ontario are available by request with
            additional travel fees.
          </p>
        </div>

        <OntarioServiceMap compact />
      </section>

      <section className="home-resource-grid home-resource-grid--single">
        <article className="guide-feature guide-feature--compact">
          <span className="feature-icon"><Icon name="book" /></span>
          <span className="eyebrow">Free Wedding Resource</span>
          <h2>{siteContent.guide.title}</h2>
          <p>
            Prepare for the religious ceremony, Ontario marriage requirements,
            and the details worth confirming before your wedding day.
          </p>
          <div className="content-actions">
            <Link className="button button--primary" href="/nikah#guide-preview">
              Read The Simple Nikkah Guide
            </Link>
            <Link className="text-link" href="/blog/prepare-for-a-nikah-in-ontario">
              Prepare for your Nikkah in Ontario <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link className="text-link" href="/nikah">
              Explore Nikah Services <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </article>
      </section>

      <section className="closing-cta closing-cta--compact">
        <span className="closing-cta__seal" aria-hidden="true"><Icon name="ring" /></span>
        <span className="eyebrow">Book Your Service</span>
        <h2>Plan Your Nikah with Clarity</h2>
        <p>
          Share your date, location, and whether you need a religious ceremony,
          Ontario legal officiation, or both.
        </p>
        <p className="closing-response-note">
          <Icon name="clock" />
          <strong>{siteContent.contact.nikahResponseTime}</strong>
          after submitting the Nikah booking form
        </p>
        <div className="content-actions content-actions--center">
          <Link
            className="button button--primary"
            href="/contact"
          >
            Book a Nikah
          </Link>
          <Link className="button button--quiet" href="/nikah#guide-preview">
            Read The Simple Nikkah Guide
          </Link>
          <Link className="button button--quiet" href="/contact">
            Contact Imam Zaniar
          </Link>
        </div>
      </section>
    </div>
  );
}
