import React, { createContext, useState, useEffect } from 'react'
import productsData from '../data/products'
import tshirtData from '../data/tshirts'
import jeansData from '../data/jeans'
import dressesData from '../data/dresses'
import shoesData from '../data/shoes'

export const ProductsContext = createContext()

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    // In a real app we'd fetch from Firestore. For now use local data.
    // Merge base products with generated datasets so sections have many images
    setProducts([...productsData, ...tshirtData, ...jeansData, ...dressesData, ...shoesData])
  }, [])

  const filtered = products.filter((p) => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category ? p.category === category : true
    return matchesQuery && matchesCategory
  })

  return (
    <ProductsContext.Provider value={{ products, filtered, query, setQuery, category, setCategory }}>
      {children}
    </ProductsContext.Provider>
  )
}
