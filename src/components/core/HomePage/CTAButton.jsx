import React from 'react'
import { Link } from 'react-router-dom'

const CTAButton = ({children, active, linkto}) => {
  return (
    <Link to={linkto}>
      <div className={`h-12 min-w-33 px-3.5 w-auto  ${active ? "text-richblack-900 bg-yellow-50": "text-white bg-richblack-800"}  font-medium text-base leading-6 text-center flex items-center justify-center rounded-lg cursor-pointer hover:scale-95 transition-all duration-200 shadow-[inset_-2px_-2px_0_0_rgba(255,255,255,0.51)]`}>
        {children}
      </div>
    </Link>
  )
}

export default CTAButton
