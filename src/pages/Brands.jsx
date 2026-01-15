import React from 'react'

export default function Brands(){
  const brands = ['Brand A','Brand B','Brand C','Brand D']
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold mb-4">Brands</h1>
      <ul className="grid grid-cols-2 gap-4">
        {brands.map((b,i)=> <li key={i} className="p-4 border rounded">{b}</li>)}
      </ul>
    </div>
  )
}
