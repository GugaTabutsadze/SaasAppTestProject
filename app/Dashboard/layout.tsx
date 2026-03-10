"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "@/firebase"
import { useSetRecoilState } from "recoil"
import { userState } from "@/app/state"
import { doc, getDoc } from "firebase/firestore"

type Props = {
  children: React.ReactNode
}

const Layout = ({ children }: Props) => {
  const router = useRouter()
  const setUser = useSetRecoilState(userState)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.replace("/AuthPath/Signin")
        return
      }

      try {
        const docRef = doc(db, "users", currentUser.uid)
        const docSnap = await getDoc(docRef)

        if (!docSnap.exists()) {
          router.replace("/AuthPath/Signin")
          return
        }

        const data = docSnap.data()

        setUser({
          name: data.fullName || '',
          userName: currentUser.email?.split('@')[0] || '',
          email: currentUser.email || '',
          uid: currentUser.uid,
          role: data.role,
        })

        // ✅ ADD THIS: Redirect admins away from Dashboard
        if (data.role === "admin") {
          router.replace("/AdminPanel")
          return
        }

      } catch (error) {
        console.error(error)
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [router, setUser])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#101922] text-white">
        <p>Loading...</p>
      </div>
    )
  }

  return <>{children}</>
}

export default Layout