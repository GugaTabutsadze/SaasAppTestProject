"use client"
import Link from 'next/link'
import React from 'react'
import { userState } from '../state'
import { useRecoilValue } from 'recoil'
import Nav from '../Dashboard/components/Nav/Nav'
import UsersPannel from './components/UsersPannel/UsersPannel'


const sideNavImg = [
    {id:1, src: "/images/home-button.png", alt: "home"},
    {id:2, src: "/images/bar-chart.png", alt: "statistic"},
    {id:3, src: "/images/user.png", alt: "users"},
    {id:4, src: "/images/settings.png", alt: "settings"},
    {id:5, src: "/images/info.png", alt: "about us"},
]

const page = () => {
  const user = useRecoilValue(userState)
  return (
    <div className='flex h-screen'>
         <div className='flex flex-col items-center justify-between bg-[#101922] p-2 w-14 md:w-36'>
             <div className='flex flex-col items-center justify-between py-2 px-1.5'>
                <Link className='flex flex-col items-center gap-2' href="/">
                 <div className='flex items-center justify-center rounded-sm w-5.5 h-5.5 md:w-9.5 md:h-9.5
                    bg-[#137fec] text-base md:text-2xl font-bold italic'>
                     S
                 </div>
                 <h1 className='hidden md:block text-base md:text-2xl font-semibold italic text-white'>
                 SaaSApp
                 </h1>
                </Link>
                 <div className='flex flex-col mt-10 md:mt-20'>
                 {
                  sideNavImg.map((img) => (
                  <div key={img.id}>
                   <img src={img.src} alt={img.alt} className='my-6 cursor-pointer hover:scale-110
                        transition-all duration-200 ease-in-out w-5.5 h-5.5 md:w-7.5 md:h-7.5'/>
                   </div>
                   ))
                 }
                 </div>
             </div>
             <div className='flex flex-col items-center gap-2 py-2'>
                <img
                  src="/images/userimg.png"
                  className="w-8 h-8 rounded-full object-cover"
                  alt='userimg'
                  />
                <div className='md:flex flex-col items-center hidden  text-white text-sm'> 
                  <h3>
                    {user.fullName || user.name || user.userName || 'User'}
                  </h3>  
                </div>
             </div>
         </div>
         <div className='flex-1 border-b overflow-y-auto relative border'>
          <Nav />
          <UsersPannel />
         </div>
         
    </div>
  )
}

export default page
