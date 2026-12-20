'use client'

import React from 'react'
import { navigationLinks } from '@/lib/utils/navigation.utils'
import { socialMedia } from '@/lib/constants/social-media.constants'
import useCustomPathname from '@/lib/hooks/useCustomPathname'
import Link from 'next/link'
import LogoSVG from '../svg/LogoSVG'
import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react'

const Footer = () => {
  const pathname = useCustomPathname()

  return (
    <div className={`bg-background px-4 pt-16 sm:pt-24 pb-10`}>
      <div className="max-w-1200 mx-auto w-full">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-16 lg:gap-x-20">
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-y-6">
            <LogoSVG />
            <span className="font-body text-sm text-muted max-w-sm">
              We aim to simplify financial management, allowing business owners to focus on what
              they do best—growing their businesses.
            </span>
            <div className="flex items-center gap-x-6">
              {socialMedia.map(({ icon: Icon, linkKey, label }) => (
                <a
                  key={linkKey}
                  href={linkKey}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative w-10 h-10 bg-elevated rounded-full flex items-center justify-center overflow-hidden"
                >
                  <div className="absolute inset-0 bg-aqua-gradient rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                  <Icon className="text-white w-3.5 h-3.5 relative z-10" />
                </a>
              ))}
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <h2 className="text-white text-lg font-semibold mb-4">Contact Us</h2>
            <ul className="flex flex-col gap-y-4 font-body text-sm text-muted">
              <li className="flex items-start gap-x-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-aqua" />
                <span>450B Paradise Rd #103, Swampscott, MA 01907</span>
              </li>
              <li className="flex items-start gap-x-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-aqua" />
                <a href="mailto:pam@saltwaterbookkeeping.com" className="break-all hover:text-white duration-300">
                  pam@saltwaterbookkeeping.com
                </a>
              </li>
              <li className="flex items-start gap-x-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-aqua" />
                <a href="tel:+19786602798" className="hover:text-white duration-300">
                  (978) 660-2798
                </a>
              </li>
              <li className="flex items-start gap-x-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-aqua" />
                <span>9:00AM - 5:00PM</span>
              </li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <h2 className="text-white text-lg font-semibold mb-4">Quick Links</h2>
            <div className="flex flex-col gap-y-4">
              {navigationLinks(pathname, true).map((link, i) => (
                <div key={i} className="flex items-center gap-x-3 group">
                  <ChevronRight className="w-4 h-4 shrink-0 text-aqua duration-300 group-hover:translate-x-1" />
                  <Link
                    href={link.linkKey}
                    key={i}
                    className={`text-sm font-body duration-300 hover:text-white ${
                      link.active ? 'text-white' : 'text-muted'
                    }`}
                  >
                    {link.textKey}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="my-10 sm:my-12 w-full h-[1px] bg-elevated"></div>
        <div className="flex items-center justify-between">
          <span className="uppercase text-muted text-sm font-body">
            &copy; {new Date().getFullYear()} -{' '}
            <a
              href="https://www.sqysh.com/?utm_source=saltwaterbookkeeping&utm_medium=referral&utm_campaign=client_footer"
              target="_blank"
              rel="noopener"
              className="text-aqua cursor-pointer duration-300"
            >
              Website by Sqysh
            </a>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Footer
