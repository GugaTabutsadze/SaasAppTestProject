import Link from 'next/link'
import React from 'react'

const userImages = [
  {id: 1, src: "/images/person1.jpg", alt: "person1"},
  {id: 2, src: "/images/person2.jpg", alt: "person2"},
  {id: 3, src: "/images/person3.jpg", alt: "person3"},
]

const HeroSection = () => {
  return (
    <div>
    <div className='xl:grid xl:grid-cols-2 flex flex-col gap-4 
         items-center justify-center text-white xl:px-40 px-5 pt-40'>
      <div className='flex flex-col items-center xl:items-start space-y-8 max-w-110'>
        <h1 className='xl:text-6xl md:text-4xl text-2xl font-bold mb-6  text-gray-400'>
            Boost Your Productivity with Our App
        </h1>
        <p className='text-gray-400'>
            Discover the ultimate solution to streamline your tasks and enhance your workflow. 
            Our app is designed to help you stay organized and achieve more in less time.
        </p>
        <div className='flex items-center space-x-2'>
          <Link href='/AuthPath/Signup'>
            <button 
              className='bg-blue-500 rounded-md px-3 py-2 cursor-pointer'
            >
                Get Started
            </button>
          </Link>
            <button className='bg-blue-950 rounded-md px-3 py-2 cursor-pointer'>
                Learn More
            </button>
        </div>
        <div className='flex items-center text-gray-400'>
           {
            userImages.map((image) => (
              <img
               key={image.id}
               src={image.src}
               alt={image.alt}
               className='w-8 h-8 rounded-full border-2 border-white 
               inline-block -ml-3 first:ml-0 object-cover aspect-square'
              />
            ))
           }
           <span className='ml-5'>
            Trusted By 20,000+ Teams
           </span>
        </div>
      </div>
      <div className='flex xl:items-center xl:justify-end justify-center'>
        <img 
          className='xl:w-3/4 md:w-full sm:w-full md:hover:scale-105 transition-transform duration-300'
          src="/images/statistic.jpg"
          alt='statistic'
        />
      </div>
    </div>
       <ul className='flex items-center justify-between bg-[#101922] w-full h-20 mt-12 px-10 md:px-40'>
        <UserInfo text="20K+" subText='Active Users'/>
        <UserInfo text="80+" subText='Countries'/>
        <UserInfo text="99.9%" subText='Uptime'/>
        <UserInfo text="24/7" subText='Support'/>
       </ul>

    </div>
  )
}

export default HeroSection


function UserInfo({ text, subText }: { text: string; subText?: string }) {
  return (
    <li className=''>
      <p className='text-white text-md md:text-2xl font-bold'>
        {text}
      </p>
      <span className='text-gray-400 text-sm'>
        {subText}
      </span>
    </li> 
    
  )
}