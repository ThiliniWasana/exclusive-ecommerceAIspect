import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCategories } from '../services/categoryService'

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
  const [active,     setActive]     = useState(0)
  const [categories, setCategories] = useState([])
  const [hoveredCat, setHoveredCat] = useState(null)
  const navigate = useNavigate()
  const slide    = slides[active]

  useEffect(() => {
    getCategories()
      .then(data => setCategories(data))
      .catch(err => console.error('Categories error:', err))
  }, [])

  const goToCategory = (catName) => {
    // encode the category name properly for URL
    navigate(`/products?category=${encodeURIComponent(catName)}`)
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-4">

      {/* Sidebar */}
      <aside className="hidden lg:block w-52 border-r border-gray-200 pr-4">
        <ul className="text-sm space-y-1 text-gray-700">
          {categories.map(cat => (
            <li
              key={cat.id}
              className="relative"
              onMouseEnter={() => setHoveredCat(cat.id)}
              onMouseLeave={() => setHoveredCat(null)}
            >
              <div
                onClick={() => goToCategory(cat.name)}
                className={`flex justify-between items-center cursor-pointer px-2 py-1.5 rounded transition
                  ${hoveredCat === cat.id
                    ? 'text-red-500'
                    : 'hover:text-red-500'
                  }`}
              >
                <span>{cat.name}</span>
                {cat.subcategories?.length > 0 && (
                  <span className="text-xs text-gray-400">›</span>
                )}
              </div>

              {/* Dropdown */}
              {cat.subcategories?.length > 0 && hoveredCat === cat.id && (
                <div className="absolute left-full top-0 ml-1 w-48 bg-white border border-gray-200 rounded-md shadow-xl z-50 py-2">
                  {cat.subcategories.map(sub => (
                    <div
                      key={sub.id}
                      onClick={() => goToCategory(sub.name)}
                      className="px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-500 cursor-pointer transition"
                    >
                      {sub.name}
                    </div>
                  ))}
                </div>
              )}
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
          alt="hero"
          className="h-48 md:h-56 object-contain z-10"
        />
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