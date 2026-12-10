import React from 'react'
import { ArrowRight } from 'lucide-react'

const ArrowAnimated = () => {
  return (
    <div className="relative shrink-0 w-10 h-10 overflow-hidden bg-aqua-strong">
      <div className="absolute left-0 top-0 flex items-center justify-center w-full h-full transform transition-transform duration-300 group-hover:translate-x-full">
        <ArrowRight className="w-5 h-5 text-white" />
      </div>
      <div className="absolute left-0 top-0 flex items-center justify-center w-full h-full transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0">
        <ArrowRight className="w-5 h-5 text-white" />
      </div>
    </div>
  )
}

export default ArrowAnimated
