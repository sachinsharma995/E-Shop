// 75 shoes products with 2 Unsplash images each (150 images total)
const shoes = Array.from({ length: 75 }).map((_, i) => {
  const idx = i + 1
  return {
    id: `shoes-${idx}`,
    title: `Sneakers ${idx}`,
    category: 'shoes',
    price: 69.99 + (idx % 7) * 4,
    images: [
      `https://source.unsplash.com/800x800/?shoes,sneakers&sig=${idx + 500}`,
      `https://source.unsplash.com/800x800/?shoes,footwear&sig=${idx + 550}`
    ],
    description: `Comfortable sneakers #${idx}`
  }
})

export default shoes
