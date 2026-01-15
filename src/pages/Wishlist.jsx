import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

export default function Wishlist() {
  const [wish, setWish] = useState([])

  // Simple demo: show first 6 as suggested wishlist items and allow adding to local wish state
  const suggestions = products.slice(0, 6)

  function addToWish(p) {
    setWish((prev) => (prev.find((x)=>x.id===p.id) ? prev : [...prev, p]))
  }

  function removeFromWish(id) {
    setWish((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Wishlist</h1>
      {wish.length === 0 ? <div className="mb-4 text-gray-600">No items yet. Suggestions below.</div> : (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">My Wishlist Items ({wish.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {wish.map((p)=> (
              <div key={p.id} className="bg-white p-4 rounded shadow">
                <img src={p.images?.[0]} alt={p.title} className="h-40 w-full object-cover rounded mb-3" />
                <h3 className="font-semibold mb-3">{p.title}</h3>
                <button 
                  onClick={() => removeFromWish(p.id)} 
                  className="w-full px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Remove from Wishlist
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-4">Suggested</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {suggestions.map((p)=> (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <img src={p.images?.[0]} alt={p.title} className="h-40 w-full object-cover rounded" />
            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="text-sm font-semibold">{p.title}</div>
              <button onClick={()=>addToWish(p)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm whitespace-nowrap">Save</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
