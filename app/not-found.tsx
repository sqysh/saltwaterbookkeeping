import React from 'react'
import Picture from '@/components/common/Picture'
import Link from 'next/link'

const NotFound = () => {
  return (
    <div className="my-32">
      <div className="px-3">
        <div className="max-w-screen-xl w-full mx-auto flex flex-col justify-center items-center">
          <Picture
            src="/images/404.webp"
            alt="Not Found 404"
            className="w-full max-w-md h-full mb-10"
            priority={true}
            sizes="448px"
          />

          <Link
            href="/"
            className="bg-aqua px-7 py-4 text-background font-bold text-center hover:bg-aqua-strong hover:text-white duration-200"
          >
            Go Back To Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
