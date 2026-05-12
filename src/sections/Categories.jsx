import { useState } from 'react'
import { AiOutlineMobile, AiOutlineDesktop, AiOutlineCamera } from 'react-icons/ai'
import { BsSmartwatch, BsHeadphones, BsController } from 'react-icons/bs'

const categories = [
  { id: 1, label: 'Phones',      icon: <AiOutlineMobile size={40} /> },
  { id: 2, label: 'Computers',   icon: <AiOutlineDesktop size={40} /> },
  { id: 3, label: 'SmartWatch',  icon: <BsSmartwatch size={40} /> },
  { id: 4, label: 'Camera',      icon: <AiOutlineCamera size={40} /> },
  { id: 5, label: 'HeadPhones',  icon: <BsHeadphones size={40} /> },
  { id: 6, label: 'Gaming',      icon: <BsController size={40} /> },
]

export default function Categories() {
  const [active, setActive] = useState(4) // Camera active by default (matches design)

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* Divider top */}
      <div className="border-t border-gray-200 mb-10" />

      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
            <span className="text-red-500 text-sm font-semibold">Categories</span>
          </div>
          <h2 className="text-2xl font-bold">Browse By Category</h2>
        </div>

        {/* Arrows */}
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
            ‹
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
            ›
          </button>
        </div>
      </div>

      {/* Category boxes */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={`flex flex-col items-center justify-center border rounded-md py-6 px-2 gap-3 transition-all
              ${active === cat.id
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-red-500 hover:text-white hover:border-red-500'
              }`}
          >
            {cat.icon}
            <span className="text-sm font-medium">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Divider bottom */}
      <div className="border-t border-gray-200 mt-10" />
    </section>
  )
}