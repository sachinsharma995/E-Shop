import React from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import ImageLoader from '../components/ImageLoader'

export default function NewArrivals(){
  const items = products.slice(0, 12)
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">New Arrivals</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map(p=> <ProductCard key={p.id} product={p} onAdd={()=>{}} />)}
      </div>
    </div>
  )
}
