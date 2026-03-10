"use client"
import { userState } from '@/app/state'
import { auth } from '@/firebase'
import React, { use } from 'react'
import { useRecoilValue, useSetRecoilState } from 'recoil'
import { signOut } from 'firebase/auth';



const Nav = () => {
  const user = useRecoilValue(userState)

  async function handleSignOut() {
    await signOut(auth) 
  }


  return (
    <div className='w-full'>
        <nav className="flex items-center justify-between h-16 border-b fixed left-14
              md:left-36 right-0 py-2 px-1.5 md:px-5 bg-white z-50">
         <div className='flex items-center gap-3 md:gap-10'>
           <div className='hidden md:flex flex-col items-start w-80'>
              <span className='text-gray-400 font-bold italic'>
                Welcome Back
                {user.role === "admin" ? " Admin!" : " User!"}
              </span>
              <div className='flex items-center'>
                <h2 className='text-black font-bold text-lg'>
                  {user.fullName || user.name || user.userName || 'User'}
                </h2>
                <img
                 className='w-6 h-6 aspect-square object-cover ml-2'
                 src="/images/hands.png"
                 alt="hand"
                />
              </div>
           </div> 
            <input
             suppressHydrationWarning
             type="text"
             placeholder="Search..."
             className="md:ml-14 w-40 sm:w-56 md:w-72 lg:w-96 border px-3 py-2 rounded-md bg-gray-200 
            border-gray-300 outline-none text-sm text-gray-600"
           />
         </div>
         <div className='flex items-center space-x-3'>
            <img
             src="/images/bell.png"
             className='w-5 h-5 md:w-6 md:h-6 rounded-full object-cover cursor-pointer'
             alt="Notification"
            />
            <img
             suppressHydrationWarning
             onClick={handleSignOut}
             src="/images/userimg.png"
             className='w-7 h-7 md:w-8 md:h-8 rounded-full object-cover cursor-pointer'
             alt="user"
            />
         </div>
        </nav>
     </div>
  )
}

export default Nav
