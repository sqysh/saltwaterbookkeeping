import { ComponentType } from 'react'

interface NavigationLinkProps {
  textKey: string
  linkKey: string
  active: boolean
}

interface SocialMediaProps {
  linkKey: string
  label: string
  icon: ComponentType<{ className?: string }>
}

export type { NavigationLinkProps, SocialMediaProps }
