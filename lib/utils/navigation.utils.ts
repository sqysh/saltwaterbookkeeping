import { NavigationLinkProps } from '@/types/header.footer.types'

export const navigationLinks = (
  path: string,
  isVisible: boolean
): NavigationLinkProps[] => {
  const links = [
    {
      textKey: 'Home',
      linkKey: '/',
      active: path === '/'
    },
    {
      textKey: 'About',
      linkKey: '/about',
      active: path === '/about'
    },
    {
      textKey: 'QuickBooks Services',
      linkKey: '/services',
      active: path === '/services'
    },
    {
      textKey: 'Testimonials',
      linkKey: '/testimonials',
      active: path === '/testimonials'
    },
    {
      textKey: 'Contact',
      linkKey: '/contact',
      active: path === '/contact'
    }
  ]

  if (isVisible) {
    links.push({
      textKey: 'Login',
      linkKey: '/login',
      active: path === '/login'
    })
  }

  return links
}
