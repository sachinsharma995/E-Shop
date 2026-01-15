// 75 dress products with 2 Unsplash images each (150 images total)
const dresses = Array.from({ length: 75 }).map((_, i) => {
  const idx = i + 1
  return {
    id: `dress-${idx}`,
    title: `Summer Dress ${idx}`,
    category: 'dress',
    price: 59.99 + (idx % 4) * 5,
    images: [
      `https://source.unsplash.com/800x800/?dress,summer&sig=${idx + 300}`,
      `https://source.unsplash.com/800x800/?dress,women&sig=${idx + 350}`
    ],
    description: `Light & breezy dress #${idx}`
  }
})

export default dresses
