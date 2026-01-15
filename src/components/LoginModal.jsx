import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'

export default function LoginModal({ onClose }) {
  const { signInGoogle, signInEmail, signUpEmail } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function onLogin(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await signInEmail(email, password)
      onClose()
    } catch (err) {
      alert('Login failed: ' + err.message)
    } finally { setLoading(false) }
  }

  async function onSignup(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await signUpEmail(email, password)
      onClose()
    } catch (err) {
      alert('Signup failed: ' + err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500">✕</button>
        <h2 className="text-xl font-semibold mb-3">Sign in to E-Shop</h2>
        <form onSubmit={onLogin} className="space-y-3">
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border px-3 py-2 rounded" />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full border px-3 py-2 rounded" />
          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary px-4 py-2 rounded">{loading? 'Signing...' : 'Login'}</button>
            <button onClick={onSignup} disabled={loading} className="px-4 py-2 border rounded">Sign up</button>
          </div>
        </form>
        <div className="mt-4">
          <button onClick={async ()=>{ setLoading(true); try{ await signInGoogle(); onClose() }catch(e){ alert(e.message) } finally{ setLoading(false) } }} className="w-full px-4 py-2 bg-red-500 text-white rounded">Continue with Google</button>
        </div>
      </div>
    </div>
  )
}
