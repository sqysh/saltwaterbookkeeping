'use client'

import { ReactNode } from 'react'
import useScrollToTop from '@/lib/hooks/useScrollToTop'
import useCustomPathname from '@/lib/hooks/useCustomPathname'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/Footer'
import NavigationDrawer from '@/components/NavigationDrawer'

// Marketing pages get the header, drawer and footer; login and 404 render bare
const SITE_PAGES = ['/', '/about', '/services', '/testimonials', '/contact']
const showSiteChrome = (path: string) => SITE_PAGES.includes(path)

export function RootLayoutWrapper({ children }: { children: ReactNode }) {
  useScrollToTop()
  const path = useCustomPathname()

  return (
    <>
      {showSiteChrome(path) && <Header />}
      {showSiteChrome(path) && <NavigationDrawer />}
      <main>{children}</main>
      {showSiteChrome(path) && <Footer />}
    </>
  )
}
