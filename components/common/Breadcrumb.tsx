import Link from 'next/link'
import React, { FC } from 'react'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbProps {
  breadcrumb: string
}

const Breadcrumb: FC<BreadcrumbProps> = ({ breadcrumb }) => {
  return (
    <div className="flex items-center gap-2 text-sm font-body text-white px-4 py-2">
      <Link href="/">Home</Link>
      <ChevronRight className="w-3 h-3" />
      <span>{breadcrumb}</span>
    </div>
  )
}

export default Breadcrumb
