import './globals.css'
import { RootLayoutWrapper } from './root-layout'
import { siteMetadata } from './metadata'
import { poppins, roboto } from '@/lib/fonts'
import StructuredData from '@/components/common/StructuredData'

export const metadata = siteMetadata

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
    </html>
  )
}
