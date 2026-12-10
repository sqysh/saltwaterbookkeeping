import React from 'react'
import Hero from '@/components/elements/Hero'
import TestimonialBlock from '@/components/elements/TestimonialBlock'
import { pageMetadata } from '@/app/metadata'

export const metadata = pageMetadata({
  title: 'Testimonials',
  description:
    'Read what clients say about working with Pam and Saltwater Bookkeeping, a QuickBooks bookkeeping service in Swampscott, MA.',
  path: '/testimonials'
})

const Testimonials = () => {
  return (
    <>
      <Hero src="/images/testimonials-bg.webp" title="Testimonials" />
      <TestimonialBlock />
    </>
  )
}

export default Testimonials
