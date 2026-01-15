## ImageLoader Component - Usage Guide

### Overview
The `ImageLoader` component dynamically loads images from Unsplash Source API based on component/page names. It requires **no local images** and derives keywords automatically.

### Location
- Component: `src/components/ImageLoader.jsx`
- Example Page: `src/pages/Gallery.jsx` (accessible at `/gallery`)

---

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pageName` | string | 'ecommerce' | Name of the page/component. Converted to keywords automatically (e.g., "ProductDetails" → "product,detail") |
| `customKeywords` | string | null | Optional: Override auto-generated keywords (e.g., "shoes,sneakers") |
| `width` | number | 800 | Image width in pixels |
| `height` | number | 600 | Image height in pixels |
| `altText` | string | null | Alt text for accessibility. Auto-generated from pageName if not provided |
| `className` | string | '' | Tailwind classes for wrapper div |
| `imageClassName` | string | 'w-full h-full object-cover' | Tailwind classes for img element |
| `index` | number | 0 | Optional: Index for unique image variety (increments sig parameter) |

---

### Basic Usage Examples

#### 1. Simple Image in a Page
```jsx
import ImageLoader from '../components/ImageLoader'

export default function MyPage() {
  return (
    <div className="h-96 rounded-lg overflow-hidden">
      <ImageLoader
        pageName="MyPage"
        width={800}
        height={600}
        className="w-full h-full"
      />
    </div>
  )
}
```

#### 2. Image Grid with Loop
```jsx
export default function Gallery() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-64 rounded overflow-hidden">
          <ImageLoader
            pageName="Gallery"
            width={400}
            height={300}
            index={i}
            className="w-full h-full"
          />
        </div>
      ))}
    </div>
  )
}
```

#### 3. Custom Keywords Override
```jsx
<ImageLoader
  pageName="Products"
  customKeywords="shoes,sneakers,footwear"
  width={600}
  height={400}
  altText="Premium sneaker collection"
/>
```

#### 4. Responsive Hero Section
```jsx
<div className="h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
  <ImageLoader
    pageName="Home"
    customKeywords="fashion,shop"
    width={1200}
    height={400}
    className="w-full h-full"
    imageClassName="w-full h-full object-cover"
  />
</div>
```

#### 5. With Hover Effects
```jsx
<div className="h-48 rounded overflow-hidden">
  <ImageLoader
    pageName="Featured"
    width={400}
    height={300}
    className="w-full h-full"
    imageClassName="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
  />
</div>
```

---

### How It Works

1. **Automatic Keyword Generation**
   - Input: `pageName="ProductDetails"`
   - Process: Converts camelCase to words → `["product", "details"]` → joins with commas
   - Result: Keywords = `"product,details"`
   - Unsplash will return images matching these keywords

2. **Unique Image URLs**
   - Each component call generates a unique signature based on:
     - `pageName` + `index` + timestamp (mod 10000)
   - This ensures Unsplash returns different images on each request

3. **Responsive & Lazy Loading**
   - `loading="lazy"` attribute defers image loading until needed
   - `object-cover` maintains aspect ratio in containers
   - Responsive via Tailwind classes

4. **Fallback Handling**
   - If Unsplash fails, falls back to placeholder image
   - Placeholder includes page name

---

### Best Practices

1. **Always use meaningful page/component names** for better keyword generation
   ```jsx
   // ✓ Good
   <ImageLoader pageName="ProductDetails" />
   
   // ✗ Poor
   <ImageLoader pageName="Page1" />
   ```

2. **Use custom keywords for specific needs**
   ```jsx
   // Override auto-generated keywords if needed
   <ImageLoader 
     pageName="Products"
     customKeywords="luxury,designer,fashion"
   />
   ```

3. **Wrap in container with fixed height** for consistent layouts
   ```jsx
   // ✓ Recommended
   <div className="h-64 rounded overflow-hidden">
     <ImageLoader pageName="Gallery" />
   </div>
   
   // ✗ Avoid (no height constraint)
   <ImageLoader pageName="Gallery" />
   ```

4. **Use `index` prop in loops** for variety
   ```jsx
   {items.map((item, i) => (
     <ImageLoader key={i} pageName="Gallery" index={i} />
   ))}
   ```

5. **Optimize image sizes** based on display area
   ```jsx
   // Thumbnail
   <ImageLoader width={200} height={200} />
   
   // Full-width banner
   <ImageLoader width={1200} height={400} />
   ```

---

### SEO & Accessibility

- **Alt Text**: Automatically generated from page name
  - Example: `pageName="ProductDetails"` → Alt: `"ProductDetails image from product,detail"`
  - Override with `altText` prop for custom descriptions

- **Lazy Loading**: Images load only when entering viewport
  
- **Semantic HTML**: Standard `<img>` tags for crawler compatibility

---

### Integration Points

To use ImageLoader in any existing page:

1. Import the component:
   ```jsx
   import ImageLoader from '../components/ImageLoader'
   ```

2. Add in your JSX:
   ```jsx
   <ImageLoader pageName="YourPageName" />
   ```

3. (Optional) Wrap with Tailwind classes for styling

That's it! No local images needed, responsive by default.

---

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not loading | Check internet connection; Unsplash may rate-limit. Try custom keywords. |
| Wrong image type | Use `customKeywords` to override (e.g., `customKeywords="shoes"`) |
| Placeholder showing | Fallback is active; typically means network issue. Check browser console. |
| Layout broken | Ensure container has fixed `height` or use Tailwind height classes |

---

### Testing the Component

Visit `/gallery` page in your app to see a live example with all features demonstrated.

