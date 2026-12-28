import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth'
import { adminUid, auth } from '../firebase'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => onAuthStateChanged(auth, async (nextUser) => {
    try {
      if (nextUser) {
        if (nextUser.uid === adminUid) setUser(nextUser)
        else { setUser(null); await firebaseSignOut(auth) }
      } else setUser(null)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, () => setLoading(false)), [])

  const signIn = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    if (credential.user.uid !== adminUid) {
      await firebaseSignOut(auth)
      throw new Error('This Firebase account is not configured as the store admin.')
    }
    setUser(credential.user)
  }
  const signOut = () => firebaseSignOut(auth)
  const value = useMemo(() => ({ user, isSignedIn: Boolean(user), loading, signIn, signOut }), [user, loading])
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const authContext = useContext(AdminAuthContext)
  if (!authContext) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return authContext
}
