import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ProductsContext } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../context/CartContext'

const CATEGORIES = [
  { name: 'T-Shirts', icon: '👕', path: '/category/t-shirt' },
  { name: 'Jeans', icon: '👖', path: '/category/jeans' },
  { name: 'Dresses', icon: '👗', path: '/category/dress' },
  { name: 'Shoes', icon: '👟', path: '/category/shoes' }
]

const TESTIMONIALS = [
  { name: 'Sarah', text: 'Amazing quality and fast shipping! Highly recommend.' },
  { name: 'John', text: 'Great selection and prices. Will definitely shop again.' },
  { name: 'Emma', text: 'Customer service was excellent. Very satisfied!' }
]

export default function Home() {
  const { filtered } = useContext(ProductsContext)
  const { addToCart } = useContext(CartContext)

  const galleryImages = filtered.flatMap((p) => (p.images ? p.images : p.image ? [p.image] : []))
  const featuredProducts = filtered.slice(0, 6)

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="rounded-lg p-8 md:p-12" style={{ background: 'linear-gradient(135deg,var(--color-primary),var(--color-accent))' }}>
        <div className="container-wide text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Welcome to E-Shop</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6 opacity-90">Discover trending styles for men and women. Quality products, fast delivery, easy returns.</p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/products" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Shop All Products
            </Link>
            <Link to="/new-arrivals" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              View New Arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.path} to={cat.path}>
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition text-center cursor-pointer">
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-lg">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-blue-600 hover:underline font-semibold">
            View All →
          </Link>
        </div>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No products available.</p>
        )}
      </section>

      {/* Promotion Banner */}
      <section className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold mb-2">Special Offer</h3>
        <p className="text-lg mb-4">Get 20% off on your first purchase with code WELCOME20</p>
        <Link to="/products" className="inline-block bg-white text-orange-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
          Shop Now
        </Link>
      </section>

      {/* Testimonials Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-yellow-500 text-2xl mb-3">★★★★★</div>
              <p className="text-gray-700 mb-4 italic">"{t.text}"</p>
              <p className="font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Gallery</h2>
        {galleryImages.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {galleryImages.slice(0, 100).map((src, i) => (
              <div 
                key={i} 
                className="h-40 overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              >
                <img 
                  src={src} 
                  alt={`gallery-${i}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No gallery images available.</p>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
        <p className="mb-4 opacity-90">Get the latest updates on new products and exclusive offers!</p>
        <div className="flex gap-2 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-4 py-2 rounded text-black"
          />
          <button className="bg-white text-blue-600 px-6 py-2 rounded font-semibold hover:bg-gray-100 transition">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center py-8">
        <h3 className="text-2xl font-bold mb-4">Ready to Start Shopping?</h3>
        <p className="text-gray-600 mb-6">Browse our entire collection of quality products</p>
        <Link to="/products" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Explore Products
        </Link>
      </section>
    </div>
  )
}
