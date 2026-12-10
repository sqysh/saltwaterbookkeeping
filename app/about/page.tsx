import React from 'react'
import Hero from '@/components/elements/Hero'
import Picture from '@/components/common/Picture'
import Video from '@/components/Video'
import SectionHeading from '@/components/common/SectionHeading'
import WhoWeAre from '@/components/elements/WhoWeAre'
import HighlightCards from '@/components/home/HighlightCards'
import { pageMetadata } from '@/app/metadata'

export const metadata = pageMetadata({
  title: 'About Us',
  description:
    'Meet Pam, founder of Saltwater Bookkeeping in Swampscott, MA, who brings a career in technology and data management to bookkeeping for small businesses.',
  path: '/about'
})

const About = () => {
  return (
    <div>
      <Hero src="/images/about-bg.webp" title="About Us" />
      <div className="px-4 pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-40 relative">
        <div className="max-w-3xl lg:max-w-5xl xl:max-w-1200 mx-auto w-full flex flex-col md:grid md:grid-cols-12 gap-y-12 md:gap-x-12 lg:gap-x-10">
          <div className="md:col-span-6 order-2 sm:order-1">
            <div className="relative z-10 w-full h-fit flex items-center justify-center overflow-hidden">
              <Video
                className="absolute top-0 left-0 w-full h-full object-cover"
                src="/videos/u-vid.mp4"
                lazy
              />
              <Picture
                src="/images/pam.webp"
                alt="Pam Saltwater Bookkeeping"
                className="object-cover relative z-30 w-full h-full"
                priority={false}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <Picture
              src="/images/many-triangles.webp"
              alt="Geometric triangles"
              className="block animate-float object-cover absolute right-0 md:top-32 z-[-1] w-175 h-175 aspect-square"
              priority={false}
              sizes="700px"
            />
          </div>
          <div className="flex flex-col md:col-span-6 order-1 sm:order-2 relative z-10">
            <SectionHeading text="The Heart of Saltwater Bookkeeping" />
            <span className="mt-5 text-15 font-body">
              Welcome to Saltwater Bookkeeping! I&apos;m thrilled to offer my services to small
              businesses and entrepreneurs who need reliable, accurate bookkeeping solutions.
            </span>
            <span className="mt-5 text-15 font-body">
              After a successful career in technology, specializing in data management, I decided to
              bring my expertise into the world of bookkeeping. My attention to detail, technical
              background, and passion for helping others achieve financial clarity inspired me to
              start Saltwater Bookkeeping.
            </span>
            <span className="mt-5 text-15 font-body">
              My journey in tech gave me a deep understanding of the importance of well-organized
              data and systems, and I now use those skills to streamline bookkeeping processes for
              my clients. I aim to simplify financial management, allowing business owners to focus
              on what they do best—growing their businesses.
            </span>
            <span className="mt-5 text-15 font-body">
              Outside of bookkeeping, I&apos;m a mother of three, grandmother of three, and enjoy
              spending time by the ocean.
            </span>
            <span className="mt-5 text-15 font-body">
              Whether you&apos;re looking to get your finances organized or need ongoing support,
              I&apos;m here to help!
            </span>
          </div>
          <div className="col-span-12"></div>
        </div>
      </div>
      <HighlightCards />
      <WhoWeAre />
    </div>
  )
}

export default About
