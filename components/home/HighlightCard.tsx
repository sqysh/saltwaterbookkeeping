import React, { FC } from 'react'
import Link from 'next/link'
import ArrowAnimatedLink from '../common/ArrowAnimated'

interface HightlightCardProps {
  card: { img: string; icon: string; title: string }
}

const HighlightCard: FC<HightlightCardProps> = ({ card }) => {
  return (
    <Link
      href="/services"
      className="card-container col-span-12 md:col-span-6 lg:col-span-4 flex flex-col items-center group"
    >
      <div className="w-full overflow-hidden">
        <div
          style={{ backgroundImage: `url(${card.img})` }}
          className="bg-cover bg-no-repeat w-full aspect-[16/10] relative"
        >
          <div className="wave-container">
            <div className="wave-inner-container">
              <div className="wave"></div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`w-full sm:w-11/12 lg:w-full xl:w-11/12 bg-elevated h-28 -mt-16 flex items-center justify-between gap-3 px-4 sm:px-5 relative z-40 overflow-hidden
      before:absolute before:content-[''] before:top-0 before:-left-3 before:bg-aqua-gradient before:w-20 before:h-40 before:skew-x-[20deg]
      before:z-0
      `}
      >
        <div className="flex items-center gap-x-3 min-w-0 relative z-10">
          <span className="shrink-0 h-14 w-14 border-[3px] border-border rounded-full bg-aqua flex items-center justify-center">
            <div
              style={{ backgroundImage: `url(${card.icon})` }}
              className="w-8 h-8 bg-cover bg-no-repeat group-hover:animate-tilt"
            ></div>
          </span>
          <span className="min-w-0 font-bold text-base sm:text-lg lg:text-base xl:text-lg leading-snug hyphens-auto">{card.title}</span>
        </div>
        <ArrowAnimatedLink />
      </div>
    </Link>
  )
}

export default HighlightCard
