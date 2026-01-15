import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'

export default function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')

  function onPlaceOrder(e) {
    e.preventDefault()
    // In a real app this would create an order in Firestore.
    clearCart()
    window.location.href = '/order-confirmation'
  }

  if (cart.length === 0) return <div>Your cart is empty</div>

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <form onSubmit={onPlaceOrder} className="space-y-3 mt-4">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="w-full border px-3 py-2 rounded" />
        <input value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="Shipping address" className="w-full border px-3 py-2 rounded" />
        <div className="font-bold">Total: ${total.toFixed(2)}</div>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Place Order</button>
      </form>
    </div>
  )
}
