import React from 'react'

interface LinkLabSectionProps {
  children: React.ReactNode
  href: string
}

export const LinkLabSection: React.FC<LinkLabSectionProps> = ({ children, href }) => {
  return (
    <li>
      <a
        href={href}
        className='text-slate-600 hover:text-blue-600 font-medium text-base transition-colors duration-150 relative py-1 after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all after:duration-200'
      >
        {children}
      </a>
    </li>
  )
}
