import './globals.css';
import './typography.css';

import Link from 'next/link';
import Script from 'next/script';
import localFont from 'next/font/local';
import ActiveNavLink from './components/active-nav-link';
import ConversionTracking from './components/conversion-tracking';
import MobileNavigation from './components/mobile-navigation';
import SiteBrand from './components/site-brand';
import { siteContent, sitePathLinks } from '../lib/site-content';

const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '200 800',
  variable: '--font-body',
  display: 'swap',
});

const newsreader = localFont({
  src: './fonts/newsreader-italic-latin.woff2',
  weight: '200 800',
  style: 'italic',
  variable: '--font-accent',
  display: 'swap',
  preload: false,
});

const primaryLinks = [
  { href: '/nikah', label: 'Nikah' },
  { href: '/lectures', label: 'Lectures' },
  { href: '/workshops', label: 'Workshops' },
  { href: '/media', label: 'Press Kit' },
  { href: '/upcoming-book', label: 'Upcoming Book' },
  { href: '/blog', label: 'Blog' },
];

export const metadata = {
  metadataBase: new URL(siteContent.siteUrl),
  title: {
    default: siteContent.name,
    template: `%s | ${siteContent.name}`,
  },
  description: siteContent.shortDescription,
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: 'any' },
      { url: '/favicon.svg?v=3', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png?v=3', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: [
      { url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' },
    ],
  },
  verification: {
    google: process.env.GOOGLE_SEARCH_CONSOLE_VERIFICATION || undefined,
    other: {
      'msvalidate.01': process.env.BING_VERIFICATION || undefined,
    },
  },
};

export default function RootLayout({ children }) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID || 'G-KLS3Q0KPD9';
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-KJ822DDV';
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID || 'z0vdb3ksnf';
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteContent.siteUrl}/#person`,
        name: siteContent.name,
        url: siteContent.siteUrl,
        image: `${siteContent.siteUrl}${siteContent.heroImage}`,
        jobTitle: siteContent.title,
        description: siteContent.shortDescription,
        telephone: siteContent.contact.phoneHref.replace('tel:', ''),
        sameAs: [
          siteContent.contact.instagram,
          siteContent.contact.linkedin,
          siteContent.reviews.googleBusinessProfileUrl,
        ],
        areaServed: siteContent.serviceAreas,
        knowsAbout: [
          'Nikah ceremonies',
          'Nikkah preparation',
          'Ontario marriage officiation',
          'Lectures and khutbahs',
          'Community speaking',
          'Conference speaking',
          'Media and podcast appearances',
          'Technology and AI talks',
          'Islamic fintech and charitable innovation',
          'Mosque fundraising',
          'Islamic charity fundraising',
          'Meezan',
          'Zakah.com',
          'AutoAjr',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteContent.siteUrl}/#website`,
        url: siteContent.siteUrl,
        name: siteContent.name,
        description: siteContent.shortDescription,
        publisher: {
          '@id': `${siteContent.siteUrl}/#person`,
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteContent.siteUrl}/#business`,
        name: siteContent.name,
        url: siteContent.siteUrl,
        image: `${siteContent.siteUrl}${siteContent.heroImage}`,
        description: siteContent.shortDescription,
        telephone: siteContent.contact.phoneHref.replace('tel:', ''),
        founder: { '@id': `${siteContent.siteUrl}/#person` },
        areaServed: siteContent.serviceAreas.map((name) => ({ '@type': 'City', name })),
        sameAs: [siteContent.contact.instagram, siteContent.contact.linkedin],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Nikah and Ontario marriage officiation',
          itemListElement: ['Religious Nikah ceremony', 'Ontario legal marriage officiation', 'Combined Nikah and legal officiation'].map((name) => ({
            '@type': 'Offer', itemOffered: { '@type': 'Service', name, provider: { '@id': `${siteContent.siteUrl}/#person` } },
          })),
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${newsreader.variable}`}>
      <head>
        {gtmId ? (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
          </Script>
        ) : null}
        {clarityId ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script",${JSON.stringify(clarityId)});`}
          </Script>
        ) : null}
      </head>
      <body>
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {ga4Id ? (
          <Script id="google-analytics-fallback" strategy="lazyOnload">
            {`(function(id){
var existing=Array.from(document.scripts).some(function(s){return s.src.indexOf('/gtag/js')!==-1&&s.src.indexOf(id)!==-1;});
if(existing)return;
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
var script=document.createElement('script');script.async=true;
script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
document.head.appendChild(script);
window.gtag('js',new Date());window.gtag('config',id,{anonymize_ip:true});
})(${JSON.stringify(ga4Id)});`}
          </Script>
        ) : null}
        <ConversionTracking />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="site-header__inner">
            <SiteBrand />

            <nav className="site-nav site-nav--desktop" aria-label="Primary">
              <ul>
                {primaryLinks.map((link) => (
                  <li key={link.href}>
                    <ActiveNavLink className={link.featured ? 'nav-featured' : undefined} href={link.href}>
                      {link.label}
                    </ActiveNavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="header-actions">
              <Link
                className="button button--primary button--header"
                href="/contact"
              >
                Book a Nikah
              </Link>
              <MobileNavigation links={primaryLinks} />
            </div>
          </div>
        </header>

        <main id="main-content" className="site-main">
          {children}
        </main>

        <footer className="site-footer">
          <div className="site-footer__inner">
            <div className="footer-intro">
              <p className="footer-eyebrow">Imam Zaniar Ahmad</p>
              <p className="footer-description">{siteContent.shortDescription}</p>
              <Link className="footer-cta" href="/contact">
                Contact Imam Zaniar <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div>
              <p className="footer-heading">Explore</p>
              <ul className="footer-links footer-links--explore">
                {sitePathLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-heading">Contact</p>
              <ul className="footer-links">
                <li>
                  <Link href="/contact">
                    Book a Nikah
                  </Link>
                </li>
                <li>
                  <a href={siteContent.contact.phoneHref}>
                    Call for lectures or fundraising
                  </a>
                </li>
                <li>
                  <a href={siteContent.contact.smsHref}>
                    Send an SMS text
                  </a>
                </li>
                <li>
                  <a
                    href={siteContent.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Imam Zaniar Ahmad on Instagram"
                  >
                    Learn more about Imam Zaniar
                  </a>
                </li>
              </ul>
              <p className="footer-area">{siteContent.contact.phoneOnlyNote}</p>
              <p className="footer-area">
                Serving Toronto, Peel–Halton, Hamilton–Waterloo, Niagara–Brant,
                and nearby Ontario communities.
              </p>
            </div>
          </div>

          <div className="site-footer__fineprint">
            <p>Copyright {new Date().getFullYear()} Imam Zaniar Ahmad. All rights reserved.</p>
            <div>
              <Link href="/privacy">Privacy</Link>
              <Link href="/accessibility">Accessibility</Link>
              <a href="/sitemap.xml">Sitemap</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
