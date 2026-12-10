import { FC } from 'react'

interface SectionHeadingProps {
  text: string
  className?: string
}

const SectionHeading: FC<SectionHeadingProps> = ({ text, className = '' }) => (
  <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] ${className}`}>{text}</h2>
)

export default SectionHeading
