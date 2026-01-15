import React, { useContext } from 'react'
import toINR from '../utils/currency'
import { CartContext } from '../context/CartContext'

export default function Cart() {
  const { cart, updateQty, removeFromCart, total, clearCart } = useContext(CartContext)

  if (cart.length === 0) return <div>Your cart is empty</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded shadow">
            <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{item.title}</div>
              <div className="text-sm text-gray-600">${item.price} each</div>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))} className="px-2 bg-gray-100">-</button>
                <div className="px-3">{item.qty}</div>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2 bg-gray-100">+</button>
                <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-600">Remove</button>
              </div>
            </div>
            <div className="font-bold">{toINR(item.price * item.qty)}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded shadow flex items-center justify-between">
        <div className="font-bold text-lg">Total: {toINR(total)}</div>
        <div className="flex gap-2">
          <button onClick={clearCart} className="px-4 py-2 border rounded">Clear</button>
          <button className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
        </div>
      </div>
    </div>
  )
}
