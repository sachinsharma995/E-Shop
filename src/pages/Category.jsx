import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ProductsContext } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../context/CartContext'
import ImageLoader from '../components/ImageLoader'

export default function Category() {
  const { category } = useParams()
  const { products } = useContext(ProductsContext)
  const { addToCart } = useContext(CartContext)

  const items = products.filter((p) => p.category === category)

  return (
    <div className="container-wide">
      <h1 className="text-2xl font-bold mb-4">Category: {category}</h1>
      {items.length === 0 ? <div>No items in this category</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      )}
    </div>
  )
}
