"use client"
import { userState } from '@/app/state'
import { auth, db } from '@/firebase'
import { createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth'
import { doc, serverTimestamp, setDoc, getDoc } from 'firebase/firestore'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { FcGoogle } from 'react-icons/fc'
import { RxEyeNone, RxEyeOpen } from 'react-icons/rx'
import { useSetRecoilState } from 'recoil'
import { useRouter } from "next/navigation"
import { signUpSchema } from '@/lib/validation'



const SignUpInputs = () => {
  const [showPassword, setShowPassword] = React.useState(false)
  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [fullName, setFullName] = React.useState('')
  const router = useRouter()

  const toggleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  async function handleSignUp() {
  const result = signUpSchema.safeParse({ fullName, email, password, confirmPassword })
  if (!result.success) {
    alert(result.error.issues[0].message)
    return
  }

  if (!fullName || !email || !password || !confirmPassword) {
    alert("Fill all fields")
    return
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match")
    return
  }

  try {
    // 1️⃣ Create user in Firebase Auth
    const userCred = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCred.user

    // 2️⃣ Determine role
    const role = "user"

    // 3️⃣ Set user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      fullName,
      email: user.email,
      role,
      photoURL: user.photoURL || null,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })

    // 4️⃣ Fetch document to confirm
    const userDocSnap = await getDoc(doc(db, "users", user.uid))
    const userData = userDocSnap.data()
    const finalRole = (userData?.role || "").toLowerCase().trim()

    // 5️⃣ Redirect based on role
    if (finalRole === "admin") {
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
        <h1 className='text-3xl font-bold'>Get Started</h1>
        <p className='text-center text-sm text-gray-400'>
          Create an account to join thousands of teams
        </p>
      </div>

      <div className='flex flex-col items-center w-full p-4'>
        <div className='flex flex-col items-center justify-center max-w-2xl w-full'>
          <div className='flex items-start flex-col space-y-2 w-full max-w-90'>
            <label>Full Name:</label>
            <input
              suppressHydrationWarning
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              type='text'
              placeholder='Enter Your Full Name'
              className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127] rounded-sm p-2 outline-none focus:placeholder:opacity-0'
            />

            <label>Email Address:</label>
            <input
              suppressHydrationWarning
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type='email'
              placeholder='Enter Your Email'
              className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127] rounded-sm p-2 outline-none focus:placeholder:opacity-0'
            />

            <label>Password:</label>
            <div className='flex flex-col items-end space-y-2 w-full relative'>
              <input
                suppressHydrationWarning
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter Your Password'
                className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127] rounded-sm p-2 outline-none focus:placeholder:opacity-0'
              />
              {showPassword ? (
                <RxEyeOpen onClick={toggleShowPassword} className='absolute right-2 top-3' />
              ) : (
                <RxEyeNone onClick={toggleShowPassword} className='absolute right-2 top-3' />
              )}
            </div>

            <label>Confirm Password:</label>
            <div className='flex flex-col items-end space-y-2 w-full relative'>
              <input
                suppressHydrationWarning
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder='Confirm Your Password'
                className='max-w-110 w-full border border-[#3b4754] bg-[#1c2127] rounded-sm p-2 outline-none focus:placeholder:opacity-0'
              />
              {showPassword ? (
                <RxEyeOpen onClick={toggleShowPassword} className='absolute right-2 top-3' />
              ) : (
                <RxEyeNone onClick={toggleShowPassword} className='absolute right-2 top-3' />
              )}
            </div>

            <button
              suppressHydrationWarning
              onClick={handleSignUp}
              className='w-full bg-blue-500 rounded-sm py-2 cursor-pointer mt-5'
            >
              Sign Up
            </button>

            <div className='flex items-center space-x-3 w-full px-1 mt-5'>
              <div className='h-px border border-gray-800 flex-1'></div>
              <span>Or Sign up with</span>
              <div className='h-px border border-gray-800 flex-1'></div>
            </div>

            <div className='flex items-center space-x-3 w-full mt-5'>
              <button 
                suppressHydrationWarning
                className='flex items-center justify-center gap-3 w-full cursor-pointer bg-[#1c2127] border border-[#3b4754] rounded-md py-2'>
                <FcGoogle /> Google
              </button>
              <button className='flex items-center justify-center gap-3 w-full cursor-pointer bg-[#1c2127] border border-[#3b4754] rounded-md py-2'>
                <FaGithub /> Github
              </button>
            </div>
          </div>
        </div>

        <div className='mt-5'>
          <p className='text-gray-400 flex flex-col sm:flex-row items-center gap-2'>
            Already a member?
            <Link href={'/AuthPath/Signin'} className='text-blue-500 ml-1'>
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignUpInputs
