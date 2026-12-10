'use client'

import React, { PointerEvent, useEffect, useRef, useState } from 'react'
import SectionHeading from '../common/SectionHeading'
import { Testimonial } from '@/lib/constants/testimonials.constants'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const CARD_GAP = 40 // gap-x-10
const SWIPE_THRESHOLD = 50

const TestimonialCarousel = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const swipeStartX = useRef<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [slideWidth, setSlideWidth] = useState(0)

  // Slide distance = one card + the gap; re-measured whenever the card resizes
  useEffect(() => {
    const firstCard = trackRef.current?.firstElementChild
    if (!firstCard) return
    const observer = new ResizeObserver(([entry]) =>
      setSlideWidth((entry.target as HTMLElement).offsetWidth + CARD_GAP)
    )
    observer.observe(firstCard)
    return () => observer.disconnect()
  }, [])

  const lastIndex = testimonials.length - 1
  const isFirstSlide = currentIndex === 0
  const isLastSlide = currentIndex >= lastIndex

  const moveToSlide = (direction: 'prev' | 'next') =>
    setCurrentIndex((i) => (direction === 'next' ? Math.min(i + 1, lastIndex) : Math.max(i - 1, 0)))

  const onPointerDown = (e: PointerEvent) => {
    swipeStartX.current = e.clientX
  }

  const onPointerUp = (e: PointerEvent) => {
    if (swipeStartX.current === null) return
    const delta = e.clientX - swipeStartX.current
    swipeStartX.current = null
    if (delta <= -SWIPE_THRESHOLD) moveToSlide('next')
    if (delta >= SWIPE_THRESHOLD) moveToSlide('prev')
  }

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <SectionHeading text="Client Experiences" />
        {testimonials.length > 0 && (
          <div className="flex items-center gap-x-3 mt-4 md:mt-0">
            <button
              type="button"
              aria-label="Previous testimonial"
              disabled={isFirstSlide}
              onClick={() => moveToSlide('prev')}
              className="p-3 rounded-full shadow-lg bg-background text-white disabled:bg-elevated disabled:text-subtle disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              disabled={isLastSlide}
              onClick={() => moveToSlide('next')}
              className="p-3 rounded-full shadow-lg bg-background text-white disabled:bg-elevated disabled:text-subtle disabled:cursor-default"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      {testimonials.length === 0 ? (
        <div className="text-sm font-medium mt-4">
          No testimonials yet—check back soon to see what people are saying!
        </div>
      ) : (
        <div className="md:mr-[-700px] mt-10 sm:mt-16">
          <div className="relative w-full mx-auto overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-x-10 py-8 relative left-0 cursor-grab touch-pan-y select-none transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * slideWidth}px)` }}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStartX.current = null)}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="md:min-w-[450px] w-full md:max-w-[600px] md:aspect-[13/9] bg-background p-8 flex flex-col shrink-0"
                >
                  <div className="bg-aqua-gradient p-3 w-fit -mt-12 mb-10 relative after:absolute after:content-[''] after:top-0 after:-left-[9px] after:h-0 after:border-r-[9px] after:border-r-aqua after:border-t-[16px] after:border-t-transparent">
                    <div
                      style={{ backgroundImage: `url('/images/quotations.webp')` }}
                      className="bg-no-repeat bg-cover bg-center w-14 h-14"
                    ></div>
                  </div>
                  <div className="flex flex-col h-full justify-between">
                    <div className="mb-4 md:mb-0">
                      <div className="flex items-center gap-x-1.5 mb-3">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-aqua fill-current" />
                        ))}
                      </div>
                      <span className="text-lg font-body text-muted mb-9 leading-relaxed">
                        {testimonial.feedback}
                      </span>
                    </div>
                    <span className="text-white text-[22px] font-bold">
                      {testimonial.customerName}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TestimonialCarousel
