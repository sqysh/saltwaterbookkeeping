import React from 'react'
import Link from 'next/link'
import LogoHorizontal from '../svg/LogoHorizontal'
import { navigationLinks } from '@/lib/utils/navigation.utils'
import useCustomPathname from '@/lib/hooks/useCustomPathname'
import useScrollFromTop from '@/lib/hooks/useScrollFromTop'
import { useAppStore } from '@/stores/appStore'
import { Menu, Phone } from 'lucide-react'

const Header = () => {
  const path = useCustomPathname()
  const hasScrolled = useScrollFromTop(8)
  const openNavigationDrawer = useAppStore((s) => s.openNavigationDrawer)
  // Contact gets its own button on the right
  const links = navigationLinks(path, false).filter((link) => link.linkKey !== '/contact')

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        hasScrolled ? 'bg-background/80 backdrop-blur-md border-border' : 'bg-background border-transparent'
      }`}
    >
      <div className="max-w-1200 mx-auto h-16 lg:h-[72px] px-4 1200:px-0 flex items-center justify-between gap-x-8">
        <Link href="/" aria-label="Saltwater Bookkeeping home" className="shrink-0">
          <LogoHorizontal className="h-7 lg:h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-x-8">
          {links.map((link) => (
            <Link
              key={link.linkKey}
              href={link.linkKey}
              aria-current={link.active ? 'page' : undefined}
              className={`relative py-1 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-aqua after:origin-left after:transition-transform after:duration-300 ${
                link.active
                  ? 'text-white after:scale-x-100'
                  : 'text-muted hover:text-white after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              {link.textKey}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-x-6">
          <a
            href="tel:+19786602798"
            className="hidden xl:flex items-center gap-x-2 text-sm font-body text-muted transition-colors hover:text-white"
          >
            <Phone className="w-3.5 h-3.5 text-aqua" />
            (978) 660-2798
          </a>
          <Link
            href="/login"
            className="text-sm font-medium text-muted transition-colors hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/contact"
            aria-current={path === '/contact' ? 'page' : undefined}
            className="rounded-full bg-aqua px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-aqua-strong hover:text-white"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={openNavigationDrawer}
          className="lg:hidden -mr-2 p-2 text-white transition-colors active:text-aqua"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}

export default Header
