// 75 t-shirt products with 2 Unsplash images each (150 images total)
const tshirts = Array.from({ length: 75 }).map((_, i) => {
  const idx = i + 1
  return {
    id: `tshirt-${idx}`,
    title: `Classic Tee ${idx}`,
    category: 't-shirt',
    price: 19.99 + (idx % 5) * 2,
    images: [
      `https://source.unsplash.com/800x800/?tshirt,men&sig=${idx}`,
      `https://source.unsplash.com/800x800/?tshirt,style&sig=${idx + 50}`
    ],
    description: `Comfortable cotton tee, style #${idx}`
  }
})

export default tshirts
