import React from 'react'
import LogoWave from '../svg/LogoWave'
import TestimonialCarousel from './TestimonialCarousel'
import { testimonialsData } from '@/lib/constants/testimonials.constants'

const TestimonialBlock = () => {
  return (
    <div className="h-full w-full bg-elevated relative overflow-hidden">
      <div className="bg-sphere bg-no-repeat bg-center bg-contain w-full h-full max-w-[500px] lg:max-w-[750px] absolute z-0 left-1/2 transform -translate-x-1/2" />
      <div className="h-full px-4 py-16 sm:py-24 lg:py-32 flex justify-center">
        <div className="max-w-1200 w-full mx-auto relative">
          <div className="flex items-center gap-x-4 mb-7">
            <LogoWave w="40" h="26.82" />
            <span className="text-15 font-body font-bold uppercase tracking-widest">Testimonials</span>
          </div>
          <TestimonialCarousel testimonials={testimonialsData} />
        </div>
      </div>
    </div>
  )
}

export default TestimonialBlock
