import React from 'react'

/**
 * ImageLoader - Dynamically loads images from Unsplash Source API based on component/page name
 * @param {string} pageName - Name of the page or component (e.g., "ProductDetails", "Home")
 * @param {string} customKeywords - Optional custom keywords (e.g., "shoes,sneakers"). If not provided, pageName is converted to keywords
 * @param {number} width - Image width (default: 800)
 * @param {number} height - Image height (default: 600)
 * @param {string} altText - Alt text for the image. If not provided, generates from pageName
 * @param {string} className - Tailwind classes for styling
 * @param {string} imageClassName - Tailwind classes for the img element itself
 * @param {number} index - Optional index for unique sig parameter (for variety in images)
 * @returns {JSX.Element} Image element with dynamic Unsplash Source URL
 */
export default function ImageLoader({
  pageName = 'ecommerce',
  customKeywords = null,
  width = 800,
  height = 600,
  altText = null,
  className = '',
  imageClassName = 'w-full h-full object-cover',
  index = 0
}) {
  // Convert page name to keywords
  const generateKeywords = (name) => {
    // Convert camelCase to lowercase with hyphens and spaces
    const words = name
      .replace(/([A-Z])/g, ' $1')
      .toLowerCase()
      .trim()
      .split(' ')
      .filter(w => w.length > 0)
    return words.join(',')
  }

  // Use custom keywords if provided, otherwise generate from pageName
  const keywords = customKeywords || generateKeywords(pageName)

  // Generate meaningful alt text
  const generatedAltText = altText || `${pageName} image from ${keywords}`

  // Generate unique sig based on pageName and index for image variety
  const sig = `${pageName}-${index}-${Date.now() % 10000}`

  // Build Unsplash Source URL
  const imageUrl = `https://source.unsplash.com/${width}x${height}/?${keywords}&sig=${sig}`

  return (
    <div className={className}>
      <img
        src={imageUrl}
        alt={generatedAltText}
        className={imageClassName}
        loading="lazy"
        onError={(e) => {
          // Fallback image if Unsplash fails
          e.target.src = `https://via.placeholder.com/${width}x${height}?text=${pageName}`
        }}
      />
    </div>
  )
}
