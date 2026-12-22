import './globals.css'
import { RootLayoutWrapper } from './root-layout'
import { siteMetadata } from './metadata'
import { poppins, roboto } from '@/lib/fonts'
import StructuredData from '@/components/common/StructuredData'
import { GoogleAnalytics } from '@next/third-parties/google'

export const metadata = siteMetadata

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased">
        <RootLayoutWrapper>{children}</RootLayoutWrapper>
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  )
}
