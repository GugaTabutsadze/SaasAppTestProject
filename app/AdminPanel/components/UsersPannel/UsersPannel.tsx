import { auth, db } from '@/firebase'
import { collection, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore'
import React, { useEffect } from 'react'

type User = {
  uid: string
  fullName: string
  email: string
  role: string
  createdAt: any
}

const UsersPannel = () => {
    const [allUsers, setAllUsers] = React.useState<User[]>([])
    const [deleting, setDeleting] = React.useState<string | null>(null)

    useEffect(() => {
        const fetchUsers = async () => {
          try {
            const usersRef = collection(db, 'users')
            const q = query(usersRef, orderBy('createdAt', 'asc'))
            const querySnapshot = await getDocs(q)
            
            const usersData: User[] = querySnapshot.docs.map(doc => ({
              uid: doc.id,
              ...(doc.data() as Omit<User, 'uid'>)
            }))
    
            setAllUsers(usersData)
          } catch (err) {
            console.error('Error fetching users:', err)
          }
        }
    
        fetchUsers()
      }, [])

    async function handleDelete(uid: string) {
      if (!confirm("Delete this user?")) return
      
      setDeleting(uid)
      
      try {
        // Get current user's token
        const user = auth.currentUser
        if (!user) {
          alert("Not authenticated")
          return
        }

        const token = await user.getIdToken()

        const res = await fetch("/api/admin/deleteUser", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ uid }),
        })

        if (!res.ok) {
          const error = await res.json()
          throw new Error(error.error)
        }

        // Remove user from local state
        setAllUsers(prev => prev.filter(user => user.uid !== uid))
        alert("User deleted successfully")

      } catch (err: any) {
        console.error("Delete failed", err)
        alert(err.message || "Failed to delete user")
      } finally {
        setDeleting(null)
      }
    }

    async function handleEdit(uid: string) {
      try {
        const userRef = doc(db, "users", uid)

        await updateDoc(userRef, {
          role: "admin"
        })

        // Update UI instantly
        setAllUsers(prev =>
          prev.map(user =>
            user.uid === uid ? { ...user, role: "admin" } : user
          )
        )

        alert("User promoted to admin")

      } catch (err) {
        console.error("Update failed", err)
        alert("Failed to update user role")
      }
    }
      
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 p-4 pt-20">
      {allUsers.map(user => (
        <div key={user.uid} className="flex flex-wrap space-x-4
             mb-4 border rounded-xl p-2 shadow-sm w-full">
          <img src="/images/userimg.png" alt={user.fullName} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold">{user.fullName}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-xs text-gray-400">Role: {user.role}</p>
            <div className="flex gap-2 mt-2 border">
              <button
                onClick={() => handleDelete(user.uid)}
                disabled={deleting === user.uid}
                className="text-red-500 text-sm hover:underline disabled:opacity-50"
              >
                {deleting === user.uid ? "Deleting..." : "Delete"}
              </button>
              <button
                onClick={() => handleEdit(user.uid)}
                className="text-blue-500 text-sm hover:underline"
              >
                Make Admin
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default UsersPannel