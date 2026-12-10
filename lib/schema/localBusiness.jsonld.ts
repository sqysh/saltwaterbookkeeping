import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/app/metadata'
import { servicesData } from '@/lib/constants/services.constants'
import { socialMedia } from '@/lib/constants/social-media.constants'
import { toJsonLd } from '@/lib/utils/_shared.utils'

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '450B Paradise Rd #103',
  addressLocality: 'Swampscott',
  addressRegion: 'MA',
  postalCode: '01907',
  addressCountry: 'US'
}

const BUSINESS_ID = `${SITE_URL}/#business`

export const localBusinessJsonLd = {
  __html: toJsonLd({
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': BUSINESS_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.webp`,
    image: `${SITE_URL}/opengraph-image.jpg`,
    email: 'pam@saltwaterbookkeeping.com',
    telephone: '+1-978-660-2798',
    address: ADDRESS,
    geo: { '@type': 'GeoCoordinates', latitude: 42.4709, longitude: -70.9176 },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      '450B Paradise Rd #103, Swampscott, MA 01907'
    )}`,
    areaServed: { '@type': 'Place', name: 'North Shore, Massachusetts' },
    sameAs: socialMedia.map((profile) => profile.linkKey),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'QuickBooks Services',
      itemListElement: servicesData.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.title }
      }))
    }
  })
}

export const websiteJsonLd = {
  __html: toJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': BUSINESS_ID }
  })
}
