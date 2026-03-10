import { adminAuth, adminDb } from "@/lib/firebase-admin"
import { headers } from "next/headers"

export async function POST(req: Request) {
  try {
    // 1️⃣ Get authorization token
    const headersList = await headers()
    const authHeader = headersList.get("authorization")

    if (!authHeader?.startsWith("Bearer ")) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const idToken = authHeader.split("Bearer ")[1]

    // 2️⃣ Verify token
    const decodedToken = await adminAuth.verifyIdToken(idToken)
    const adminUid = decodedToken.uid

    // 3️⃣ Check Firestore role for the admin
    const adminDoc = await adminDb.collection("users").doc(adminUid).get()

    if (!adminDoc.exists || adminDoc.data()?.role !== "admin") {
      return Response.json({ error: "Forbidden - Admin only" }, { status: 403 })
    }

    // 4️⃣ Get UID to delete
    const { uid } = await req.json()
    if (!uid) {
      return Response.json({ error: "UID required" }, { status: 400 })
    }

    // 5️⃣ Prevent admin from deleting themselves
    if (uid === adminUid) {
      return Response.json({ error: "Admins cannot delete themselves" }, { status: 400 })
    }

    // 6️⃣ Delete from Firebase Auth
    await adminAuth.deleteUser(uid)

    // 7️⃣ Delete from Firestore
    await adminDb.collection("users").doc(uid).delete()

    return Response.json({ success: true })
  } catch (error: any) {
    console.error("Delete error:", error)
    return Response.json({ error: error.message || "Failed to delete" }, { status: 500 })
  }
}