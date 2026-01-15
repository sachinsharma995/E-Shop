// 75 jeans products with 2 Unsplash images each (150 images total)
const jeans = Array.from({ length: 75 }).map((_, i) => {
  const idx = i + 1
  return {
    id: `jeans-${idx}`,
    title: `Denim Jeans ${idx}`,
    category: 'jeans',
    price: 49.99 + (idx % 6) * 3,
    images: [
      `https://source.unsplash.com/800x800/?jeans,denim&sig=${idx}`,
      `https://source.unsplash.com/800x800/?jeans,blue&sig=${idx + 150}`
    ],
    description: `Classic denim jeans #${idx}`
  }
})

export default jeans
