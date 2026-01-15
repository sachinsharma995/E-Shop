import React, { useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ProductsContext } from '../context/ProductsContext'
import { CartContext } from '../context/CartContext'
import ImageLoader from '../components/ImageLoader'

export default function Products() {
  const { filtered, setQuery, setCategory } = useContext(ProductsContext)
  const { addToCart } = useContext(CartContext)
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('')

  useEffect(() => {
    const q = searchParams.get('search') || ''
    setQuery(q)
  }, [searchParams, setQuery])

  function onCategory(cat) {
    setActiveCategory(cat)
    setCategory(cat)
  }

  return (
    <div className="container-wide">
      <div className="flex gap-2 mb-4">
        {['', 'dress', 'shoes', 't-shirt', 'jeans'].map((c) => (
          <button key={c} onClick={() => onCategory(c)} className={`px-3 py-1 rounded ${activeCategory===c? 'bg-blue-600 text-white':'bg-gray-100'}`}>
            {c || 'All'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
    </div>
  )
}
