import React, { createContext, useState, useEffect } from 'react'
import { auth, googleProvider } from '../firebase/firebaseConfig'
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Placeholder auth state logic. In a real project, add onAuthStateChanged listener.
  useEffect(() => {
    // No-op for now; user will be set after login calls
  }, [])

  async function signInGoogle() {
    const res = await signInWithPopup(auth, googleProvider)
    setUser(res.user)
  }

  async function signInEmail(email, password) {
    const res = await signInWithEmailAndPassword(auth, email, password)
    setUser(res.user)
  }

  async function signUpEmail(email, password) {
    const res = await createUserWithEmailAndPassword(auth, email, password)
    setUser(res.user)
  }

  async function logout() {
    await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signInGoogle, signInEmail, signUpEmail, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
