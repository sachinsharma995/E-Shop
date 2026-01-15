import React from 'react'

// Placeholder orders page to show order tracking/status
export default function Orders() {
  const dummy = [
    { id: 'ord_1', status: 'Processing', total: 79.98 },
    { id: 'ord_2', status: 'Shipped', total: 149.99 }
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <div className="space-y-4">
        {dummy.map((o) => (
          <div key={o.id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">Order {o.id}</div>
              <div className="text-sm text-gray-600">Status: {o.status}</div>
            </div>
            <div className="font-bold">${o.total}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
