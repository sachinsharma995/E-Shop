import React from 'react'

export default function FAQ(){
  const faqs = [
    {q: 'How do I place an order?', a:'Add items to cart and checkout.'},
    {q: 'What payment methods?', a:'This demo app does not process payments.'}
  ]
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold mb-4">FAQ</h1>
      {faqs.map((f,i)=> (
        <div key={i} className="mb-3">
          <div className="font-semibold">{f.q}</div>
          <div className="text-gray-600">{f.a}</div>
        </div>
      ))}
    </div>
  )
}
