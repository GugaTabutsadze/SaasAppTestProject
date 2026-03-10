"use client"
import React, { useEffect, useState } from "react"
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore"
import { db } from "@/firebase"

type User = {
  uid: string
  fullName: string
  email: string
  role: string
  createdAt?: any
}

const RecentUsers = () => {
  const [recentUsers, setRecentUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersRef = collection(db, "users")

        const q = query(
          usersRef,
          orderBy("createdAt", "desc"), // ✅ newest first
          limit(10)
        )

        const querySnapshot = await getDocs(q)

        const usersData: User[] = querySnapshot.docs.map((doc) => ({
          uid: doc.id,
          ...(doc.data() as Omit<User, "uid">),
        }))

        setRecentUsers(usersData)
      } catch (err) {
        console.error("Error fetching users:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return <p className="text-gray-500">Loading users...</p>
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Recent Users</h2>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {recentUsers.map((user) => (
          <li
            key={user.uid}
            className="flex items-center space-x-3 p-2 border rounded-lg"
          >
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                user.fullName || "User"
              )}&background=random`}
              alt={user.fullName || "User"}
              className="w-10 h-10 rounded-full"
            />

            <div className="flex flex-col">
              <span className="font-medium">{user.fullName || "Unnamed User"}</span>
              <span className="text-xs text-gray-500">{user.email}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentUsers