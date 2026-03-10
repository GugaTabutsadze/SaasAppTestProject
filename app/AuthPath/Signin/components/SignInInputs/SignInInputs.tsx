"use client"
import { auth, db } from '@/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import { FaGithub } from 'react-icons/fa6'
import { FcGoogle } from 'react-icons/fc'
import { RxEyeNone, RxEyeOpen } from 'react-icons/rx'

const SignInInputs = () => {
  const [showPassword, setShowPassword] = React.useState(false)
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const router = useRouter()

  const toggleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  async function handleSignIn() {
  if (!email || !password) {
    alert("Fill all fields")
    return
  }

  try {
    // Sign in with Firebase Auth
    const userCred = await signInWithEmailAndPassword(auth, email, password)
    const user = userCred.user

    // Get user role from Firestore
    const userDocRef = doc(db, "users", user.uid)
    const userDocSnap = await getDoc(userDocRef)

    if (!userDocSnap.exists()) {
      alert("User data not found. Contact admin.")
      return
    }

    const userData = userDocSnap.data()
    
    // Make sure role is trimmed and lowercase
    const role = (userData.role || "").toLowerCase().trim()

     if (role === "admin") {
       router.push("/AdminPanel")
      } else {
        router.push("/Dashboard")
      }
    } catch (err: any) {
      alert(err.message)
    }
    }

  return (
    <div className='flex flex-col items-center space-y-10 pt-10 md:pt-20 lg:pt-35
         h-screen bg-[#101922] text-white w-full overflow-y-auto'>
      <div className='flex flex-col items-center space-y-4'>
        <h1 className='text-3xl font-bold'>Welcome Back</h1>
        <p className='text-center text-sm text-gray-400'>
          Access your dashboard to manage your projects
        </p>
      </div>

      <div className='flex flex-col items-center w-full p-4'>
        <div className='flex flex-col items-center justify-center max-w-2xl w-full'>
          <div className='flex items-start flex-col space-y-2 w-full max-w-90'>
            <label>Email Address:</label>
            <input
              suppressHydrationWarning
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type='email'
              placeholder='Enter Your Email'
              className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127]
                         rounded-sm p-2 outline-none focus:placeholder:opacity-0'
            />

            <label>Password:</label>
            <div className='flex flex-col items-end space-y-2 w-full relative'>
              <input
                suppressHydrationWarning
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter Your Password'
                className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127] 
                           rounded-sm p-2 outline-none focus:placeholder:opacity-0' 
              />
              <Link href="#" className='text-blue-500 text-sm'>
                Forgot Password?
              </Link>
              {showPassword ? (
                <RxEyeOpen onClick={toggleShowPassword} className='absolute right-2 top-3'/>
              ) : (
                <RxEyeNone onClick={toggleShowPassword} className='absolute right-2 top-3'/>
              )}
            </div>

            <button 
              suppressHydrationWarning
              onClick={handleSignIn}
              className='w-full bg-blue-500 rounded-sm py-2 cursor-pointer mt-5'
            >
              Sign In
            </button>

            <div className='flex items-center space-x-3 w-full px-1 mt-5'>
              <div className='h-px border border-gray-800 flex-1'></div>
              <span>Or continue with</span>
              <div className='h-px border border-gray-800 flex-1'></div>
            </div>

            <div className='flex items-center space-x-3 w-full mt-5'>
              <button className='flex items-center justify-center gap-3 w-full cursor-pointer
                                 bg-[#1c2127] border border-[#3b4754] rounded-md py-2'>
                <FcGoogle /> Google
              </button>
              <button className='flex items-center justify-center gap-3 w-full cursor-pointer
                                 bg-[#1c2127] border border-[#3b4754] rounded-md py-2'>
                <FaGithub /> Github
              </button>
            </div>

          </div>
        </div>

        <div className='mt-5'>
          <p className='text-gray-400 flex flex-col sm:flex-row items-center gap-2'>
            Don't have an account?
            <Link href={'/AuthPath/Signup'} className='text-blue-500 ml-1'>
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignInInputs