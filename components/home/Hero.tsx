import React from 'react'
import SlideEffectLink from '../common/SlideEffectLink'
import Video from '../Video'

const Hero = () => {
  return (
    <div className="w-full relative">
      <Video
        className="w-full min-h-96 h-full sm:min-h-[500px] md:min-h-[750px] max-h-[900px] block object-cover z-0"
        src="/videos/hero.mp4"
        poster="/images/hero-poster.webp"
      />
      <div className="t-1 hidden xl:block"></div>
      <div className="t-2 hidden xl:block"></div>
      <div className="absolute px-4 z-20 top-0 left-0 flex-col w-full min-h-96 h-full max-h-[900px] flex justify-center bg-surface/20">
        <div className="max-w-1200 w-full mx-auto xl:px-0 flex flex-col gap-5">
          <p className="hidden sm:block mb-5 text-white font-body font-bold text-2xl">
            Bookkeeping Made Easy
          </p>
          <h1 className="mb-8 sm:mb-10 border-l-4 border-l-elevated pl-5 sm:pl-12 w-fit text-white text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold">
            Accurate,
            <br /> hassle-free solutions <br /> for your business.
          </h1>
          <SlideEffectLink linkKey="/contact" linkText="Contact Us" />
        </div>
      </div>
    </div>
  )
}

export default Hero
