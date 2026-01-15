import React from 'react'
import { Link } from 'react-router-dom'
import toINR from '../utils/currency'

export default function ProductCard({ product, onAdd }) {
  const thumb = (product.images && product.images[0]) || product.image

  return (
    <div className="bg-white rounded shadow p-4 w-56 h-80 flex flex-col">
      <Link to={`/products/${product.id}`} className="flex-1">
        <img src={thumb} alt={product.title} className="w-full h-40 object-cover rounded" />
        <h3 className="mt-2 font-semibold text-sm line-clamp-2">{product.title}</h3>
      </Link>
      <div className="mt-auto flex items-center justify-between">
        <div className="text-lg font-bold">{toINR(product.price)}</div>
        <button onClick={() => onAdd(product)} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Add</button>
      </div>
    </div>
  )
}
