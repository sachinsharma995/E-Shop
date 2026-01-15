import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container-wide py-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} E-Shop. Built with React + Firebase.</div>
    </footer>
  )
}
