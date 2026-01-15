import React from 'react'
import ImageLoader from '../components/ImageLoader'

/**
 * Gallery page - Demonstrates ImageLoader component usage
 * Shows dynamic image loading based on page name with responsive grid
 */
export default function Gallery() {
  const pageKeywords = ['fashion', 'style', 'trendy', 'modern', 'casual', 'elegant']

  return (
    <div className="container-wide py-8">
      <h1 className="text-3xl font-bold mb-2">Dynamic Image Gallery</h1>
      <p className="text-gray-600 mb-6">Images loaded dynamically from Unsplash Source API</p>

      {/* Hero Section - Full width responsive image */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Featured Image</h2>
        <div className="h-96 rounded-lg overflow-hidden shadow-lg">
          <ImageLoader
            pageName="Gallery"
            customKeywords="fashion,style"
            width={1200}
            height={400}
            className="w-full h-full"
            imageClassName="w-full h-full object-cover"
            index={1}
          />
        </div>
      </section>

      {/* Grid Gallery - Multiple images with dynamic loading */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Gallery Grid</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {pageKeywords.map((keyword, i) => (
            <div key={i} className="h-64 rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <ImageLoader
                pageName="Gallery"
                customKeywords={keyword}
                width={400}
                height={300}
                altText={`${keyword} image`}
                className="w-full h-full"
                imageClassName="w-full h-full object-cover hover:scale-105 transition"
                index={i}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="mt-12 p-6 bg-blue-50 rounded-lg">
        <h3 className="font-bold mb-2">About ImageLoader Component</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✓ Automatically derives keywords from page/component name</li>
          <li>✓ Responsive images with lazy loading</li>
          <li>✓ Meaningful alt text for accessibility</li>
          <li>✓ Fallback to placeholder if Unsplash fails</li>
          <li>✓ Supports custom keywords for flexibility</li>
        </ul>
      </section>
    </div>
  )
}
