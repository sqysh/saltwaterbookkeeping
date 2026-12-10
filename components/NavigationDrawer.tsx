import React, { Fragment, useRef } from 'react'
import useCustomPathname from '@/lib/hooks/useCustomPathname'
import { useAppStore } from '@/stores/appStore'
import Logo from './common/Logo'
import { navigationLinks } from '@/lib/utils/navigation.utils'
import Link from 'next/link'
import BlackPageOverlay from './common/BlackPageOverlay'
import useOutsideDetect from '@/lib/hooks/useOutsideDetect'
import { Mail, MapPin, Phone, X } from 'lucide-react'

const NavigationDrawer = () => {
  const path = useCustomPathname()
  const navigationDrawer = useAppStore((s) => s.navigationDrawer)
  const closeNavigationDrawer = useAppStore((s) => s.closeNavigationDrawer)
  const overlayRef = useRef<HTMLDivElement>(null)

  useOutsideDetect(overlayRef, closeNavigationDrawer)

  return (
    <Fragment>
      <BlackPageOverlay open={navigationDrawer} />
      <div
        ref={overlayRef}
        className={`${
          navigationDrawer ? 'translate-x-0 ' : 'translate-x-[300px]'
        } duration-200 no-scrollbar overflow-x-hidden overflow-y-auto w-[300px] h-full fixed top-0 bottom-0 right-0 z-[60] transition-all bg-background pb-20`}
      >
        <div className="flex justify-center p-6">
          <Logo onClick={closeNavigationDrawer} className="w-40" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeNavigationDrawer}
            className="text-white hover:rotate-90 duration-300 absolute top-2 right-2 p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="w-full h-[1px] bg-border"></div>
        <div className="flex flex-col mb-10">
          {navigationLinks(path, true).map((link, i) => (
            <div
              onClick={closeNavigationDrawer}
              key={i}
              className="grid grid-cols-12 items-center gap-x-4 group border-b-[1px] border-border px-6 py-3"
            >
              <Link
                href={link.linkKey}
                key={i}
                className={`col-span-11 text-sm font-body duration-300 hover:text-white ${
                  link.active ? 'text-aqua' : 'text-muted'
                }`}
              >
                {link.textKey}
              </Link>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-12 group px-6 sm:py-4">
          <Mail className="col-span-2 w-4 h-4 md:w-8 md:h-8 text-aqua group-hover:rotate-[360deg] duration-1000" />
          <div className="col-span-10 flex flex-col justify-between">
            <span className="text-xs font-body mb-1.5 sm:mb-4 uppercase text-muted">
              Email Us
            </span>
            <span className="text-white font-body font-bold text-sm">pam@saltwaterbookkeeping.com</span>
          </div>
        </div>
        <div className="grid grid-cols-12 group px-6 py-2.5 sm:py-4">
          <Phone className="col-span-2 w-4 h-4 md:w-8 md:h-8 text-aqua group-hover:rotate-[360deg] duration-1000" />
          <div className="col-span-10 flex flex-col justify-between">
            <span className="text-xs font-body mb-1.5 sm:mb-4 uppercase text-muted">
              Have any Questions?
            </span>
            <a href="tel:+19786602798" className="text-white font-body font-bold text-sm">
              +1 (978) 660-2798
            </a>
          </div>
        </div>
        <div className="grid grid-cols-12 group px-6 py-2.5 sm:py-4">
          <MapPin className="cursor-pointer col-span-2 w-4 h-4 md:w-8 md:h-8 text-aqua group-hover:rotate-[360deg] duration-1000" />
          <div className="col-span-10 flex flex-col justify-between">
            <span className="text-xs font-body mb-1.5 sm:mb-4 uppercase text-muted">
              Bookkeeping on the North Shore
            </span>
            <span className="text-white font-body font-bold text-sm">
              450B Paradise Rd #103, Swampscott, MA 01907
            </span>
          </div>
        </div>
      </div>
    </Fragment>
  )
}

export default NavigationDrawer
