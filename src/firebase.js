import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: 'AIzaSyBEjzITKVzvQAtFI7mRJCka3BLtqTWzktU',
  authDomain: 'teelle-scent.firebaseapp.com',
  projectId: 'teelle-scent',
  storageBucket: 'teelle-scent.firebasestorage.app',
  messagingSenderId: '162180724598',
  appId: '1:162180724598:web:71439a15ebd8d6bb08ec57',
}

const app = initializeApp(firebaseConfig)

export const adminUid = 'Lrg7BRr9AjUKLihX7Td43k0TWyP2'
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
