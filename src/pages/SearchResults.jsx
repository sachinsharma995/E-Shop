import React, { useContext, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductsContext } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../context/CartContext'

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || searchParams.get('search') || ''
  const { products, setQuery } = useContext(ProductsContext)
  const { addToCart } = useContext(CartContext)

  useEffect(() => { setQuery(q) }, [q, setQuery])

  const results = products.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Search results for "{q}"</h1>
      {results.length === 0 ? <div>No results</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {results.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      )}
    </div>
  )
}
