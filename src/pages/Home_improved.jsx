import React, { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ProductsContext } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../context/CartContext'
import ImageLoader from '../components/ImageLoader'
import Loader from '../components/Loader'

/**
 * Home Page - Improved Version
 * Features:
 * - Loading states
 * - Memoized gallery images for performance
 * - Better accessibility (ARIA labels, semantic HTML)
 * - Responsive grid with consistent spacing
 * - Error handling
 * - Loading indicator
 */
export default function Home() {
  const { filtered, loading } = useContext(ProductsContext) || {}
  const { addToCart } = useContext(CartContext) || {}

  // Memoize gallery images to prevent unnecessary recalculations
  const galleryImages = useMemo(() => {
    if (!filtered || filtered.length === 0) return []
    return filtered.flatMap((p) => (p.images ? p.images : p.image ? [p.image] : []))
  }, [filtered])

  const featuredProducts = useMemo(() => filtered?.slice(0, 6) || [], [filtered])
  const gallerySlice = useMemo(() => galleryImages.slice(0, 100), [galleryImages])

  if (loading) return <Loader />

  if (!filtered || filtered.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No products available at the moment.</p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section 
        className="rounded-lg p-8 md:p-12" 
        style={{ background: 'linear-gradient(90deg,var(--color-primary),var(--color-accent))' }}
        role="banner"
      >
        <div className="container-wide text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome to E-Shop</h1>
          <p className="text-lg max-w-xl mb-6 opacity-90">
            Discover trending styles for men and women. Fast delivery, easy returns.
          </p>
          <Link 
            to="/products" 
            className="inline-block bg-white text-black px-6 py-2 rounded font-semibold hover:bg-gray-100 transition"
            aria-label="Navigate to all products"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Dynamic Banner Image */}
      <section aria-label="Featured banner">
        <div className="h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
          <ImageLoader 
            pageName="Home" 
            customKeywords="fashion,shopping,style" 
            width={1200} 
            height={400} 
            className="w-full h-full" 
            imageClassName="w-full h-full object-cover" 
          />
        </div>
      </section>

      {/* Featured Products Section */}
      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="text-2xl md:text-3xl font-bold mb-6">Featured Products</h2>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onAdd={addToCart}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No featured products available.</p>
        )}
      </section>

      {/* Gallery Section */}
      <section aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="text-2xl md:text-3xl font-bold mb-6">Gallery</h2>
        {gallerySlice.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {gallerySlice.map((src, i) => (
              <div 
                key={i} 
                className="h-40 overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow bg-gray-100"
                role="img"
                aria-label={`Gallery image ${i + 1}`}
              >
                <img 
                  src={src} 
                  alt={`Gallery image ${i + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No gallery images available.</p>
        )}
      </section>
    </div>
  )
}
