'use client'

import React, { FC, useEffect, useRef } from 'react'

interface VideoProps {
  className: string
  src: string
  poster?: string
  /** Don't download until the video is about to scroll into view */
  lazy?: boolean
}

const Video: FC<VideoProps> = ({ className, src, poster, lazy = false }) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!lazy || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        video.src = src
        video.play().catch(() => {})
        observer.disconnect()
      },
      { rootMargin: '300px' }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [lazy, src])

  return (
    <video
      ref={videoRef}
      className={className}
      src={lazy ? undefined : src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload={lazy ? 'none' : 'auto'}
    />
  )
}

export default Video
