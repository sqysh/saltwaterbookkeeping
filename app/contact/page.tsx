import React, { Fragment } from 'react'
import { ArrowUpRight, Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import Hero from '@/components/elements/Hero'
import ContactForm from './_components/ContactForm'
import { pageMetadata } from '@/app/metadata'

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Contact Saltwater Bookkeeping at 450B Paradise Rd, Swampscott, MA. Email Pam, call, or send a message to get help with your bookkeeping.',
  path: '/contact'
})

const ADDRESS = '450B Paradise Rd #103, Swampscott, MA 01907'
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`

const contactDetails: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'pam@saltwaterbookkeeping.com',
    href: 'mailto:pam@saltwaterbookkeeping.com'
  },
  { icon: Phone, label: 'Phone', value: '(978) 660-2798', href: 'tel:+19786602798' },
  { icon: MapPin, label: 'Office', value: ADDRESS },
  { icon: Clock, label: 'Hours', value: '9:00AM - 5:00PM' }
]

const Contact = () => {
  return (
    <Fragment>
      <Hero src="/images/contact-us-bg.webp" title="Contact Us" />
      <section className="px-4 py-16 sm:py-20 lg:py-28">
        <div className="max-w-1200 mx-auto grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Need any help?
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight">
              Get in touch with us
            </h2>
            <p className="mt-5 font-body leading-relaxed text-muted">
              Whether you have a question, need more information, or are ready to streamline your
              bookkeeping, we&apos;re here to help! Reach out today and let&apos;s simplify your
              financial journey.
            </p>

            <ul className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-aqua/10 text-aqua">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                      {label}
                    </p>
                    <div className="mt-1 font-body text-white break-words">
                      {href ? (
                        <a href={href} className="transition-colors hover:text-aqua">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                      {label === 'Office' && (
                        <a
                          href={DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-aqua transition-colors hover:text-white"
                        >
                          Get directions
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-elevated p-5 shadow-panel sm:p-10">
              <h2 className="text-2xl font-semibold">Send Pam a message</h2>
              <p className="mt-2 font-body text-sm text-muted">
                Fill out the form and your message goes straight to her inbox.
              </p>
              <div className="my-8 h-px bg-border" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  )
}

export default Contact
