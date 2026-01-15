import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'
import LoginModal from './LoginModal'

export default function Navbar() {
  const { cart } = useContext(CartContext)
  const { user } = useContext(AuthContext)
  const [search, setSearch] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const navigate = useNavigate()

  function onSearch(e) {
    e.preventDefault()
    navigate(`/products?search=${encodeURIComponent(search)}`)
  }

  return (
    <nav className="bg-white shadow">
      <div className="container-wide flex items-center gap-4 py-4">
        <Link to="/" className="font-bold text-xl">E-Shop</Link>
        <form onSubmit={onSearch} className="flex-1">
          <div className="max-w-xl mx-auto">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search dress, shoes, t-shirt, jeans" className="w-full rounded-lg border px-4 py-2" />
          </div>
        </form>
        <div className="flex items-center gap-4">
          <Link to="/collections" className="text-sm px-2 hidden md:inline">Collections</Link>
          <Link to="/new-arrivals" className="text-sm px-2 hidden md:inline">New</Link>
          <Link to="/cart" className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4" /></svg>
            {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">{cart.length}</span>}
          </Link>
          <Link to="/wishlist" className="text-sm px-2" aria-label="Wishlist" title="Wishlist">
            <span className="wishlist-heart">♡</span>
          </Link>
          {user ? (
            <Link to="/profile" className="px-3 py-1 bg-gray-100 rounded">{user.displayName || user.email}</Link>
          ) : (
            <button onClick={() => setShowLogin(true)} className="px-3 py-1 bg-blue-600 text-white rounded">Login</button>
          )}
        </div>
      </div>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </nav>
  )
}
