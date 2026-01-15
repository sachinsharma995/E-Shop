import React, { useState } from 'react'

export default function Contact(){
  const [msg, setMsg] = useState('')
  function onSend(e){ e.preventDefault(); alert('Message sent: '+msg); setMsg('') }
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
      <form onSubmit={onSend} className="space-y-3">
        <input placeholder="Your name" className="w-full border px-3 py-2 rounded" />
        <input placeholder="Your email" className="w-full border px-3 py-2 rounded" />
        <textarea value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Message" className="w-full border px-3 py-2 rounded h-32" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  )
}
