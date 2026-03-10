import Link from 'next/link'
import React from 'react'

type props = {
    children: React.ReactNode
}

const layout = (props: props) => {
  return (
    <div className='grid md:grid-cols-2'>
      {props.children}
      <Link href={'/'}>
      <div className='hidden md:flex items-center justify-center 
          space-x-3 bg-blue-900 h-screen'>
        <h1 className='flex items-center text-white font-bold text-3xl'>
          SaaSApp
        </h1>
        <div className='flex items-center justify-center rounded-sm w-5.5 h-5.5 md:w-9.5 md:h-9.5
              bg-[#137fec] text-base md:text-3xl font-bold italic'>
             S
        </div>
      </div>
      </Link>
    </div>
  )
}

export default layout
