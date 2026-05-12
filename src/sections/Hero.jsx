import { useState } from 'react'

const slides = [
  {
    id: 1,
    brand: '🍎 iPhone 14 Series',
    title: 'Up to 10% off Voucher',
    cta: 'Shop Now',
    bg: 'bg-black',
    image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const slide = slides[active]

  return (
    <section className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-4">

      {/* Sidebar categories */}
      <aside className="hidden lg:block w-48 border-r border-gray-200 pr-4">
        <ul className="text-sm space-y-3 text-gray-700">
          {["Woman's Fashion","Men's Fashion","Electronics","Home & Lifestyle",
            "Medicine","Sports & Outdoor","Baby's & Toys","Groceries & Pets","Health & Beauty"
          ].map(cat => (
            <li key={cat} className="flex justify-between items-center cursor-pointer hover:text-red-500">
              {cat}
              {["Woman's Fashion","Men's Fashion"].includes(cat) && <span>›</span>}
            </li>
          ))}
        </ul>
      </aside>

      {/* Banner */}
      <div className={`flex-1 ${slide.bg} rounded-md text-white flex items-center justify-between px-10 py-10 relative overflow-hidden min-h-64`}>
        <div className="z-10">
          <p className="text-sm mb-2 opacity-80">{slide.brand}</p>
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight mb-6 max-w-xs">
            {slide.title}
          </h1>
          <a href="#" className="flex items-center gap-2 text-sm underline underline-offset-4 hover:opacity-80">
            {slide.cta} →
          </a>
        </div>
        <img
          src={slide.image}
          alt="hero product"
          className="h-48 md:h-56 object-contain z-10"
        />

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full border-2 border-white transition
                ${i === active ? 'bg-white' : 'bg-transparent'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}