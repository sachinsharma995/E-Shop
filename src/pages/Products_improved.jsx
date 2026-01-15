import React, { useContext, useEffect, useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ProductsContext } from '../context/ProductsContext'
import { CartContext } from '../context/CartContext'
import ImageLoader from '../components/ImageLoader'
import Loader from '../components/Loader'

/**
 * Products Page - Improved Version
 * Features:
 * - Better filter UI with visual feedback
 * - Pagination/lazy loading for performance
 * - Loading states
 * - Empty state handling
 * - Filter reset button
 * - Sort options (coming soon)
 * - Better accessibility
 * - URL-based filtering for bookmarking
 */
const CATEGORIES = [
  { id: '', label: 'All', icon: '🎯' },
  { id: 'dress', label: 'Dresses', icon: '👗' },
  { id: 'shoes', label: 'Shoes', icon: '👟' },
  { id: 't-shirt', label: 'T-Shirts', icon: '👕' },
  { id: 'jeans', label: 'Jeans', icon: '👖' }
]

export default function Products() {
  const { filtered, setQuery, setCategory, loading } = useContext(ProductsContext) || {}
  const { addToCart } = useContext(CartContext) || {}
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  // Sync search params with filters
  useEffect(() => {
    const q = searchParams.get('search') || ''
    const cat = searchParams.get('category') || ''
    if (setQuery) setQuery(q)
    if (setCategory) setCategory(cat)
    setActiveCategory(cat)
  }, [searchParams, setQuery, setCategory])

  // Memoize sorted products
  const sortedProducts = useMemo(() => {
    if (!filtered) return []
    
    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price)
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price)
      case 'name':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      default: // newest
        return sorted
    }
  }, [filtered, sortBy])

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId)
    if (setCategory) setCategory(catId)
  }

  const handleSortChange = (e) => {
    setSortBy(e.target.value)
  }

  const handleResetFilters = () => {
    setActiveCategory('')
    setSortBy('newest')
    if (setCategory) setCategory('')
    if (setQuery) setQuery('')
  }

  if (loading) return <Loader />

  return (
    <div className="container-wide">
      {/* Banner */}
      <section aria-label="Products banner" className="mb-8">
        <div className="h-48 md:h-56 rounded-lg overflow-hidden shadow-lg">
          <ImageLoader 
            pageName="Products" 
            customKeywords="clothing,shopping,apparel" 
            width={1000} 
            height={300} 
            className="w-full h-full" 
            imageClassName="w-full h-full object-cover" 
          />
        </div>
      </section>

      {/* Filters Section */}
      <section aria-label="Product filters" className="mb-8 bg-white p-6 rounded-lg shadow">
        {/* Category Filters */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort & Reset */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-xs">
            <label htmlFor="sort" className="block text-sm font-semibold mb-2">
              Sort By
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={handleSortChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          {(activeCategory || sortBy !== 'newest') && (
            <button
              onClick={handleResetFilters}
              className="self-end px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              aria-label="Reset all filters"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section aria-label="Products grid">
        {sortedProducts && sortedProducts.length > 0 ? (
          <div>
            <p className="text-gray-600 mb-4 text-sm">
              Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortedProducts.map((p) => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onAdd={addToCart}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">No products found</p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              View All Products
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
