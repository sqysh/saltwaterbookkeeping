import React from 'react'
import SectionHeading from '../common/SectionHeading'
import { ChartPie, Handshake, ShieldCheck, ShieldUser, ThumbsUp } from 'lucide-react'
import LogoWave from '../svg/LogoWave'

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: 'Reliable Security',
    description:
      'Your financial data is safeguarded with industry-standard security measures, ensuring peace of mind.',
    img: '/images/why-1.webp'
  },
  {
    icon: ChartPie,
    title: 'Data-Driven Insights',
    description:
      'Our solutions provide actionable financial reports, helping you make informed business decisions.',
    img: '/images/why-2.webp'
  },
  {
    icon: Handshake,
    title: 'Personalized Service',
    description:
      'We focus on understanding your unique needs to deliver tailored bookkeeping solutions.',
    img: '/images/why-3.webp'
  },
  {
    icon: ThumbsUp,
    title: 'Proven Excellence',
    description:
      'With a track record of satisfied clients, we are committed to exceeding your expectations.',
    img: '/images/why-4.webp'
  },
  {
    icon: ShieldUser,
    title: 'Trusted Expertise',
    description:
      'Rely on our years of experience to deliver exceptional, reliable, and professional bookkeeping services.',
    img: '/images/why-5.webp'
  }
]

const WhyChooseUs = () => {
  return (
    <div className="px-4 pb-16 sm:pb-20 lg:pb-28">
      <div className="max-w-1200 mx-auto w-full grid grid-cols-12 gap-y-7 md:gap-8">
        <div className="col-span-12 md:col-span-4 md:aspect-square">
          <div className="flex items-center gap-x-4 mb-7">
            <LogoWave w="40" h="26.82" />
            <span className="text-15 font-body font-bold uppercase tracking-widest">Why Choose Us</span>
          </div>
          <div className="max-w-[285px] w-full">
            <SectionHeading text="Looking for the right bookkeeper?" />
          </div>
        </div>
        {whyChooseUs.map((data, i) => (
          <div
            key={i}
            className="group flex items-end justify-center bg-no-repeat bg-cover bg-center aspect-square overflow-hidden rounded-2xl col-span-12 md:col-span-4 transition-all duration-300"
            style={{ backgroundImage: `url(${data.img})` }}
          >
            <div className="bg-elevated group-hover:bg-aqua-deep/20 w-5/6 rounded-2xl px-5 pt-5 flex flex-col justify-center items-center mb-5 transition-all duration-300 group-hover:h-auto group-hover:py-8">
              <div className="w-16 h-16 bg-aqua-gradient rounded-full flex items-center justify-center border-2 border-white -mt-10 mb-5">
                <data.icon className="w-8 h-8 text-white" strokeWidth={1.75} />
              </div>
              <div className="max-w-40 text-center w-full mb-4">
                <span className="font-bold text-17 sm:text-xl group-hover:text-white">
                  {data.title}
                </span>
              </div>
              <p className="text-center leading-6 max-h-0 group-hover:max-h-[200px] scale-0 group-hover:scale-105 duration-300 text-xs sm:text-sm font-body text-white">
                {data.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WhyChooseUs
