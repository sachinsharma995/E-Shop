import React from 'react'
import { useParams } from 'react-router-dom'

export default function OrderDetails(){
  const { id } = useParams()
  // demo static order
  const order = { id, status: 'Processing', items: [{title:'Sample', qty:2, price:19.99}] }
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold mb-4">Order #{order.id}</h1>
      <div>Status: {order.status}</div>
      <div className="mt-4">
        {order.items.map((it,i)=> (
          <div key={i} className="flex justify-between py-2 border-b">{it.title}<span>{it.qty} x ${it.price}</span></div>
        ))}
      </div>
    </div>
  )
}
