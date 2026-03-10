const admin = require("firebase-admin") 
const serviceAccount = require("./serviceAccountKey.json")

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) }) 
const db = admin.firestore()

async function seedUsers() {
  for (let i = 1; i <= 200; i++) {

    const userRecord = await admin.auth().createUser({
      email: `testuser${i}@gmail.com`,
      password: "Password123!",
      displayName: `Test User ${i}`
    })

    await db.collection("users").doc(userRecord.uid).set({
      uid: userRecord.uid,
      fullName: `Test User ${i}`,
      email: `testuser${i}@gmail.com`,
      role: "user",
      isActive: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    })

    console.log(`Created user ${i}`)
  }

  console.log("Done seeding 200 users")
}

seedUsers()
