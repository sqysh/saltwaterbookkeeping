import React from 'react'
import Picture from '../common/Picture'
import SectionHeading from '../common/SectionHeading'
import DonateSVG from '../svg/DonateSVG'
import DiamondSVG from '../svg/DiamondSVG'
import LogoWave from '../svg/LogoWave'

const whoWeAre = [
  {
    icon: <DonateSVG />,
    text: 'Securing Your Financial Future'
  },
  {
    icon: <DiamondSVG />,
    text: 'Exceptional Quality, Every Time'
  }
]

const WhoWeAre = () => {
  return (
    <div className="px-4">
      <div className="max-w-1200 mx-auto w-full py-16 sm:py-20 lg:py-28 flex flex-col lg:flex-row gap-y-10 md:gap-10">
        <div className="who-we-are-img flex-1"></div>
        <div className="flex-1">
          <div className="flex items-center gap-x-4 mb-7">
            <LogoWave w="40" h="26.82" />
            <span className="text-15 font-body font-bold uppercase tracking-widest">Who We Are</span>
          </div>
          <SectionHeading text="Here to guide you through every wave of life" />
          <h2 className="mt-5 font-semibold text-aqua bg-aqua/5 p-5 border-l-4 border-l-aqua mb-8">
            Saltwater Bookkeeping, founded by a seasoned software engineer, is a new venture
            dedicated to delivering efficient and personalized financial solutions with a foundation
            of technical expertise and problem-solving skills.
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-y-5 sm:gap-x-5 mb-10">
            {whoWeAre.map((data, i) => (
              <div key={i} className=" flex items-center gap-x-4 relative group">
                <div className="absolute sm:bg-border flex items-center justify-center w-8 h-8 rounded-full z-0 duration-200 ease-in-out sm:-translate-x-4 sm:group-hover:translate-x-0"></div>
                {data.icon}

                <span className="font-medium">{data.text}</span>
              </div>
            ))}
          </div>
          <span className="leading-7 font-body text-subtle">
            Accurate bookkeeping is essential to your company’s long-term viability. Experienced,
            affordable, and reliable, we serve a variety of industries and clients from
            self-employed home-based business owners to small and medium-sized businesses with
            employees.
          </span>
          <div className="flex items-center mt-6 gap-x-3">
            <div className="bg-aqua-gradient overflow-hidden w-14 h-14 rounded-full flex items-center justify-center">
              <Picture
                src="/images/pam.webp"
                alt="CEO Saltwater Bookkeeping"
                className="w-14 h-14"
                priority={false}
                sizes="56px"
              ></Picture>
            </div>
            <div className="font-body text-subtle ">CEO, Saltwater Bookkeeping</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhoWeAre
