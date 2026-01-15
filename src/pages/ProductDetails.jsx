import React, { useContext, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ProductsContext } from '../context/ProductsContext'
import { CartContext } from '../context/CartContext'
import toINR from '../utils/currency'
import ImageLoader from '../components/ImageLoader'

export default function ProductDetails() {
  const { id } = useParams()
  const { products } = useContext(ProductsContext)
  const { addToCart } = useContext(CartContext)

  const product = products.find((p) => p.id === id)
  if (!product) return <div>Product not found</div>

  const imgs = product.images && product.images.length ? product.images : [product.image]
  const [main, setMain] = useState(imgs[0])

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <img src={main} alt={product.title} className="w-full h-96 object-cover rounded" />
        <div className="mt-4 flex gap-2">
          {imgs.map((src, i) => (
            <button key={i} onClick={() => setMain(src)} className={`border rounded overflow-hidden ${main===src? 'ring-2 ring-blue-500':''}`}>
              <img src={src} alt={`thumb-${i}`} className="w-20 h-20 object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-2 text-gray-700">{product.description}</p>
        <div className="mt-4 text-2xl font-bold">{toINR(product.price)}</div>
        <div className="mt-4 flex gap-2">
          <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded">Add to Cart</button>
          <Link to="/cart" className="px-4 py-2 border rounded">Go to Cart</Link>
        </div>
      </div>
    </div>
  )
}
