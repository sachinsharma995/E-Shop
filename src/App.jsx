import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import Category from './pages/Category'
import SearchResults from './pages/SearchResults'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import OrderDetails from './pages/OrderDetails'
import OrderConfirmation from './pages/OrderConfirmation'
import Collections from './pages/Collections'
import Brands from './pages/Brands'
import NewArrivals from './pages/NewArrivals'
import Gallery from './pages/Gallery'
import { ProductsProvider } from './context/ProductsContext'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'

export default function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container-wide py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/category/:category" element={<Category />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/orders/:id" element={<OrderDetails />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/brands" element={<Brands />} />
                <Route path="/new-arrivals" element={<NewArrivals />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </ProductsProvider>
    </AuthProvider>
  )
}
