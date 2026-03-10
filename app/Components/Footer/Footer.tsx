import Link from 'next/link'
import React from 'react'


const teamImages = [ 
    {id: 1, src: "/images/team1.jpg", alt: "Team Member 1"}, 
    {id: 2, src: "/images/team2.jpg", alt: "Team Member 2"}, 
    {id: 3, src: "/images/team3.jpg", alt: "Team Member 3"}, 
    {id: 4, src: "/images/team4.jpg", alt: "Team Member 4"}, 
] 
const Footer = () => { 
 return ( 
  <div className='flex flex-col space-y-7 items-center justify-center mt-15 px-3'> 
   <div> 
    <h1 className='text-white text-3xl font-bold'> 
        Build for modern teams 
    </h1> 
   </div> 
   <div className='grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl px-5'> 
     { teamImages.map((image) => ( 
        <div key={image.id}> 
         <img className=" w-full rounded-md object-cover transition-transform duration-300 
         ease-in-out hover:scale-105 aspect-square " 
          src={image.src} 
          alt={image.alt} 
         /> 
        </div> 
        )) 
      } 
    </div> 
      <div className='flex flex-col items-center justify-center space-y-4 bg-[#136fec] w-full max-w-6xl
         rounded-sm text-white py-14'>
        <h1 className='text-3xl font-bold'>
            Ready to get started?
        </h1>
        <p className='text-center text-sm'>
           Join thousands of developers and teams who are already
           building the future with SaaSApp
        </p>
        <div className='flex items-center space-x-3'>
            <Link href="/AuthPath/Signup">
            <button className='text-blue-500 font-bold bg-white px-3 py-1 cursor-pointer rounded-md'>
               Start for free
            </button>
            </Link>
            <button className='px-3 py-1 font-bold border cursor-pointer rounded-md'>
                Contact Sales
            </button>
        </div>
    </div>
    <div className='flex flex-col md:flex-row items-center space-y-4 text-center justify-between
        text-white w-full px-4 mt-50'>
        <div className='flex items-center justify-center space-x-2'>
            <div className='flex items-center justify-center rounded-sm w-5.5 h-5.5 md:w-9.5 md:h-9.5
              bg-[#137fec] text-base md:text-3xl font-bold italic'>
             S
            </div>
          <h1 className='text-base md:text-3xl font-semibold italic text-white'>
            SaaSApp
          </h1>
        </div>
        <ul className='flex items-center justify-center space-x-5 text-gray-400'>
            <li className='cursor-pointer'>Privacy</li>
            <li className='cursor-pointer'>Terms</li>
            <li className='cursor-pointer'>Twitter</li>
            <li className='cursor-pointer'>Github</li>
        </ul>
        <div>
            <span className='text-gray-400'>
                © 2024 SaaSApp Inc
            </span>
        </div>
    </div>
  </div>
   ) 
} 
export default Footer