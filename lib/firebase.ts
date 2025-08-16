import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getDatabase } from "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyBqXvxJniBEGd93fYJqzGR7GzPpuOwkcZ8",
  authDomain: "mystery-mart-by-awais.firebaseapp.com",
  databaseURL: "https://mystery-mart-by-awais-default-rtdb.firebaseio.com",
  projectId: "mystery-mart-by-awais",
  storageBucket: "mystery-mart-by-awais.firebasestorage.app",
  messagingSenderId: "1072248484322",
  appId: "1:1072248484322:web:e89df40e697ec8c160c9bb"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getDatabase(app)
