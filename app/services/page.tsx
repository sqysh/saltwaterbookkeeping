import React from 'react'
import Hero from '@/components/elements/Hero'
import { servicesData } from '@/lib/constants/services.constants'
import ServiceCard from '@/components/common/ServiceCard'
import { pageMetadata } from '@/app/metadata'

export const metadata = pageMetadata({
  title: 'QuickBooks Services',
  description:
    'QuickBooks setup and support, clean-up projects, accounts payable and receivable, bank reconciliations, financial reporting and end-of-year preparation.',
  path: '/services'
})

const Services = () => {
  return (
    <div>
      <Hero src="/images/services-bg.webp" title="QuickBooks Services" />
      <div className="px-4 py-16 sm:py-20 lg:py-28 relative z-40">
        <div className="max-w-screen-1200 w-full mx-auto grid grid-cols-12 gap-y-10 md:gap-10">
          {servicesData.map((service, i) => (
            <ServiceCard key={i} service={service} />
          ))}
        </div>
        <div className="flex justify-center mt-12 sm:mt-16">
          <span className="text-white font-body font-bold flex items-center gap-x-3 w-fit group text-center">
            Businesses and individuals rely on our services.
          </span>
        </div>
      </div>
    </div>
  )
}

export default Services
