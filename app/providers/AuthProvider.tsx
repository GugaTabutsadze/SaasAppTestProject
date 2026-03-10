"use client"
import { useEffect } from "react"
import { auth, db } from "@/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { useSetRecoilState } from "recoil"
import { userState } from "@/app/state"
import { useRouter } from "next/navigation"

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useSetRecoilState(userState)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser({
          name: "",
          userName: "",
          email: "",
          uid: "",
          fullName: "",
          role: "",
        })
        router.push("/AuthPath/Signin")
        return
      }

      const snap = await getDoc(doc(db, "users", firebaseUser.uid))

      if (snap.exists()) {
        const data = snap.data()

        setUser({
          name: data.fullName || "",
          userName: data.email?.split("@")[0] || "",
          email: data.email || "",    
          uid: firebaseUser.uid,
          fullName: data.fullName || "",    
          role: data.role || "",
        })          
      }
    })

    return () => unsubscribe()
  }, [])

  return <>{children}</>
}