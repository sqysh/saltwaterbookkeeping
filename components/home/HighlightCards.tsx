import React from 'react'
import HighlightCard from './HighlightCard'
import Link from 'next/link'
import { servicesData } from '@/lib/constants/services.constants'
import { ArrowRight } from 'lucide-react'

const HighlightCards = () => {
  return (
    <div className="bg-surface pb-16 sm:pb-20">
      <div className="px-4 pt-16 md:pt-0 md:-mt-24 relative z-40">
        <div className="max-w-screen-1200 w-full mx-auto grid grid-cols-12 gap-y-8 md:gap-8 md:[&>*:last-child]:col-start-4 lg:[&>*:last-child]:col-start-auto">
          {servicesData
            .map((service, i) => <HighlightCard key={i} card={service} />)
            .reverse()
            .filter((_, i) => i < 3)}
        </div>
      </div>
      <div className="flex justify-center mt-12 sm:mt-16">
        <Link
          href="/services"
          className="text-white font-body font-bold flex flex-col sm:flex-row items-center gap-x-3 w-fit group text-center"
        >
          Businesses and individuals rely on our services.{' '}
          <span className="flex items-center gap-x-2 text-sm text-aqua mt-3 sm:mt-0">
            All Services{' '}
            <ArrowRight className="w-3 h-3 group-hover:translate-x-2 duration-200 group-hover:rotate-[360deg]" />
          </span>
        </Link>
      </div>
    </div>
  )
}

export default HighlightCards
