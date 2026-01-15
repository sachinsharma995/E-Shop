import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
  const { signInGoogle, signInEmail, signUpEmail } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function onLogin(e) {
    e.preventDefault()
    try {
      await signInEmail(email, password)
      navigate('/')
    } catch (err) {
      alert('Login failed: ' + err.message)
    }
  }

  async function onSignup(e) {
    e.preventDefault()
    try {
      await signUpEmail(email, password)
      navigate('/')
    } catch (err) {
      alert('Signup failed: ' + err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded">
      <h2 className="text-xl font-bold mb-4">Login / Sign up</h2>
      <form onSubmit={onLogin} className="space-y-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border px-3 py-2 rounded" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border px-3 py-2 rounded" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
          <button onClick={onSignup} className="px-4 py-2 border rounded">Sign up</button>
        </div>
      </form>
      <div className="mt-4">
        <button onClick={async ()=>{await signInGoogle(); navigate('/')}} className="px-4 py-2 bg-red-500 text-white rounded">Sign in with Google</button>
      </div>
    </div>
  )
}
