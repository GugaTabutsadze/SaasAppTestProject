"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "@/firebase"
import { doc, getDoc } from "firebase/firestore"

export default function AdminLayout({ children } : { children: React.ReactNode }) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/AuthPath/Signin")
        return
      }

      const docSnap = await getDoc(doc(db, "users", user.uid))

      if (!docSnap.exists() || docSnap.data().role !== "admin") {
        router.replace("/Dashboard")
        return
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) return <div>Checking admin...</div>

  return <>{children}</>
}