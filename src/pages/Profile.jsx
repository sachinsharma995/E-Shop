import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

export default function Profile() {
  const { user, logout } = useContext(AuthContext)

  if (!user) return <div>Please login to view your profile.</div>

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      <div className="mb-2">Name: {user.displayName || '—'}</div>
      <div className="mb-2">Email: {user.email}</div>
      <div className="mt-4">
        <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded">Logout</button>
      </div>
    </div>
  )
}
