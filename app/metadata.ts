import type { Metadata } from 'next'

// The apex domain redirects here, so canonical URLs must use www
export const SITE_URL = 'https://www.saltwaterbookkeeping.com'
export const SITE_NAME = 'Saltwater Bookkeeping'

const DEFAULT_TITLE = 'Saltwater Bookkeeping | QuickBooks Bookkeeping in Swampscott, MA'
export const SITE_DESCRIPTION =
  "Reliable, professional QuickBooks bookkeeping for small businesses on Massachusetts' North Shore, from setup and clean-up projects to reconciliations and financial reporting."

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    'Saltwater Bookkeeping',
    'bookkeeping Swampscott MA',
    'North Shore bookkeeping',
    'small business bookkeeping',
    'QuickBooks bookkeeper',
    'QuickBooks setup and support',
    'QuickBooks clean-up',
    'bank reconciliations',
    'accounts payable',
    'accounts receivable',
    'financial reporting',
    'end of year bookkeeping'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: '/',
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  appleWebApp: {
    title: SITE_NAME,
    statusBarStyle: 'default',
    capable: true
  }
}

// Served from app/opengraph-image.jpg and app/twitter-image.jpg
const OG_IMAGE = {
  width: 1200,
  height: 630,
  alt: 'Saltwater Bookkeeping: accurate, hassle-free bookkeeping solutions for your business in Swampscott, MA'
}

// A page's openGraph/twitter replace the layout's entirely (including the file-based
// share image), so the shared fields and image are repeated here
export const pageMetadata = ({
  title,
  description,
  path
}: {
  title: string
  description: string
  path: string
}): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: path,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [{ url: '/opengraph-image.jpg', type: 'image/jpeg', ...OG_IMAGE }]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [{ url: '/twitter-image.jpg', ...OG_IMAGE }]
  }
})
