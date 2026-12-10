import React, { FC } from 'react'
import type { Metadata } from 'next'
import { ChildrenProps } from '@/types/common.types'
import Link from 'next/link'
import LogoWave from '@/components/svg/LogoWave'

export const metadata: Metadata = {
  title: 'Login',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: false }
}

const AuthLayout: FC<ChildrenProps> = ({ children }) => {
  return (
    <>
      <div className="h-[44px] bg-surface px-4 py-0.5 flex items-center">
        <Link href="/" className="flex items-center">
          <LogoWave h="20" />
          <h1 className="font-bold font-body text-muted">Saltwater Bookkeeping</h1>
        </Link>
      </div>
      <div className="bg-background min-h-[calc(100dvh-44px)] h-full">{children}</div>
    </>
  )
}

export default AuthLayout
