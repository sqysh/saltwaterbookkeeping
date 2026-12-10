import React, { FC } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface SlideEffectLinkProps {
  linkKey: string
  linkText: string
}

const SlideEffectLink: FC<SlideEffectLinkProps> = ({ linkKey, linkText }) => {
  return (
    <Link
      href={linkKey}
      className="clip-slide-left-right text-background bg-aqua flex items-center gap-x-2 py-5 px-12 font-bold text-sm w-fit relative overflow-hidden"
    >
      <span>{linkText}</span>
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  )
}

export default SlideEffectLink
