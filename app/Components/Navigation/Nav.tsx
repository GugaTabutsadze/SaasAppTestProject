'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { RxHamburgerMenu } from "react-icons/rx";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`
        fixed flex items-center justify-between z-1000
        p-4 text-white border-b-2 border-transparent
        backdrop-blur-sm transition-all duration-300 ease-in-out h-17.5
        px-2.5 sm:px-4 rounded-md bg-[#101922]
        ${isScrolled
          ? 'top-2.5 left-[4%] right-[4%] w-[92%] rounded-xl shadow-md'
          : 'top-0 left-0 right-0 w-full'
        }
      `}
    >
      <div className='flex justify-between w-full mx-4 md:mx-30 lg:mx-70 items-center'>
        <div className='flex items-center space-x-3'>
          <div className='lg:hidden'>
           <RxHamburgerMenu size={25} className='cursor-pointer'/>
          </div>
          <div className='flex items-center justify-center rounded-sm w-5.5 h-5.5 md:w-9.5 md:h-9.5
              bg-[#137fec] text-base md:text-3xl font-bold italic'>
            S
          </div>
          <h1 className='text-base md:text-3xl font-semibold italic text-white'>
            SaaSApp
          </h1>
        </div>
        <div className='flex items-center space-x-7'>
          <ul className='items-center space-x-7 text-[#9dabb9] font-bold hidden lg:flex'>
            <li className='cursor-pointer hover:text-white transition-colors duration-200 ease-in-out'>Contact</li>
            <li className='cursor-pointer hover:text-white transition-colors duration-200 ease-in-out'>About</li>
          </ul>
          <div className='flex items-center space-x-2 text-white font-bold italic text-sm md:text-base'>
            <Link href="/AuthPath/Signin">
            <button className='cursor-pointer hover:text-[#9dabb9] transition-colors duration-200 ease-in-out'>
              Login
            </button>
            </Link >
            <Link href="/AuthPath/Signup">
            <button className='bg-white/10 hover:bg-white/20
                    px-3 py-1.5 rounded-md cursor-pointer hover:scale-105 ease-in-out  transition-all
                    duration-200 will-change-transform '>
              Sign Up
            </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
