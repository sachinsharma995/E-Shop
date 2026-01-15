import React from 'react'
import { Link } from 'react-router-dom'
import toINR from '../utils/currency'

/**
 * ProductCard - Improved Version
 * Features:
 * - Better error handling for missing images
 * - Hover effects and transitions
 * - Better accessibility (aria-label, role attributes)
 * - Loading states for images
 * - Better visual hierarchy
 * - Star rating placeholder
 * - Out of stock handling
 */
export default function ProductCard({ product, onAdd }) {
  if (!product) {
    return (
      <div className="bg-white rounded-lg shadow p-4 w-56 h-80 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Product not found</p>
      </div>
    )
  }

  const thumb = (product.images && product.images[0]) || product.image || 'https://via.placeholder.com/400x300?text=No+Image'
  const isOutOfStock = product.stock === 0
  const rating = product.rating || 4.5
  const reviewCount = product.reviewCount || 0

  const handleAddClick = (e) => {
    e.preventDefault()
    if (!isOutOfStock && onAdd) {
      onAdd(product)
    }
  }

  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-4 w-56 h-80 flex flex-col group overflow-hidden">
      {/* Product Link & Image */}
      <Link 
        to={`/products/${product.id}`} 
        className="flex-1 overflow-hidden rounded-lg mb-3"
        aria-label={`View details for ${product.title}`}
      >
        <div className="relative w-full h-40 bg-gray-100 overflow-hidden">
          <img 
            src={thumb} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error'
            }}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-sm">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-blue-600 transition">
            {product.title}
          </h3>

          {/* Rating (if available) */}
          {rating && (
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-500 text-xs">★ {rating.toFixed(1)}</span>
              {reviewCount > 0 && (
                <span className="text-gray-500 text-xs">({reviewCount})</span>
              )}
            </div>
          )}
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between gap-2">
          <div className="text-lg font-bold text-gray-900">
            {toINR(product.price)}
          </div>
          <button 
            onClick={handleAddClick}
            disabled={isOutOfStock}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
              isOutOfStock
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
            }`}
            aria-label={`Add ${product.title} to cart`}
            title={isOutOfStock ? 'Product out of stock' : 'Add to cart'}
          >
            {isOutOfStock ? 'Out' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  )
}
