import { useState } from 'react'
import ProductCard from '../components/ProductCard'

const ALL_PRODUCTS = [
  { id: 1,  name: 'HAVIT HV-G92 Gamepad',      price: 120, oldPrice: 160,  rating: 5, reviews: 88,  badge: '-40%', category: 'Gaming',    image: 'https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=300' },
  { id: 2,  name: 'AK-900 Wired Keyboard',      price: 960, oldPrice: 1160, rating: 4, reviews: 75,  badge: '-35%', category: 'Computers', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300' },
  { id: 3,  name: 'IPS LCD Gaming Monitor',     price: 370, oldPrice: 400,  rating: 4, reviews: 99,  badge: '-30%', category: 'Computers', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300' },
  { id: 4,  name: 'S-Series Comfort Chair',     price: 375, oldPrice: 400,  rating: 4, reviews: 99,  badge: '-25%', category: 'Furniture', image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300' },
  { id: 20, name: 'The North Coat',             price: 260, oldPrice: 360,  rating: 5, reviews: 65,  badge: null,   category: 'Fashion',   image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=300' },
  { id: 21, name: 'Gucci Duffle Bag',           price: 960, oldPrice: 1160, rating: 4, reviews: 355, badge: null,   category: 'Fashion',   image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300' },
  { id: 22, name: 'RGB liquid CPU Cooler',      price: 160, oldPrice: 170,  rating: 4, reviews: 60,  badge: null,   category: 'Computers', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300' },
  { id: 23, name: 'Small BookShelf',            price: 360, oldPrice: null, rating: 5, reviews: 65,  badge: null,   category: 'Furniture', image: 'https://images.unsplash.com/photo-1588279102819-c2c6d19c50be?w=300' },
  { id: 30, name: 'ASUS FHD Gaming Laptop',     price: 700, oldPrice: 1160, rating: 5, reviews: 65,  badge: 'NEW',  category: 'Computers', image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300' },
  { id: 31, name: 'Quilted Satin Jacket',       price: 750, oldPrice: null, rating: 4, reviews: 55,  badge: 'NEW',  category: 'Fashion',   image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300' },
  { id: 32, name: 'GPS Shooter USB Gamepad',    price: 550, oldPrice: null, rating: 5, reviews: 44,  badge: '-40%', category: 'Gaming',    image: 'https://images.unsplash.com/photo-1592840062661-a5a7f78e2056?w=300' },
  { id: 33, name: 'Kids Electric Car',          price: 960, oldPrice: 1160, rating: 4, reviews: 65,  badge: null,   category: 'Toys',      image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=300' },
  { id: 34, name: 'Jr. Zoom Soccer Cleats',     price: 800, oldPrice: 1160, rating: 5, reviews: 35,  badge: null,   category: 'Sports',    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300' },
  { id: 35, name: 'Breed Dry Dog Food',         price: 100, oldPrice: null, rating: 3, reviews: 35,  badge: null,   category: 'Pets',      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300' },
  { id: 36, name: 'Canon EOS DSLR Camera',      price: 360, oldPrice: null, rating: 4, reviews: 95,  badge: null,   category: 'Camera',    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300' },
  { id: 37, name: 'Curology Product Set',       price: 500, oldPrice: null, rating: 4, reviews: 145, badge: null,   category: 'Beauty',    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300' },
]

const CATEGORIES = ['All', 'Computers', 'Gaming', 'Fashion', 'Camera', 'Furniture', 'Sports', 'Toys', 'Pets', 'Beauty']

const SORT_OPTIONS = [
  { value: 'default',     label: 'Default'        },
  { value: 'price-low',   label: 'Price: Low to High' },
  { value: 'price-high',  label: 'Price: High to Low' },
  { value: 'rating',      label: 'Top Rated'      },
]

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy]                     = useState('default')
  const [currentPage, setCurrentPage]           = useState(1)
  const productsPerPage = 8

  // Filter
  let filtered = selectedCategory === 'All'
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter(p => p.category === selectedCategory)

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'price-low')  return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'rating')     return b.rating - a.rating
    return 0
  })

  // Pagination
  const totalPages  = Math.ceil(filtered.length / productsPerPage)
  const startIndex  = (currentPage - 1) * productsPerPage
  const paginated   = filtered.slice(startIndex, startIndex + productsPerPage)

  const handleCategory = (cat) => {
    setSelectedCategory(cat)
    setCurrentPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-6">
        Home &nbsp;/&nbsp; <span className="text-black">All Products</span>
      </p>

      {/* Top bar: category filters + sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition
                ${selectedCategory === cat
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-red-400 hover:text-red-500'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none cursor-pointer hover:border-gray-400"
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-400 mb-6">
        Showing {startIndex + 1}–{Math.min(startIndex + productsPerPage, filtered.length)} of {filtered.length} products
      </p>

      {/* Products grid */}
      {paginated.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No products found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {paginated.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-9 h-9 rounded border border-gray-300 text-sm hover:bg-gray-100
              disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ‹
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-9 h-9 rounded border text-sm transition
                ${currentPage === i + 1
                  ? 'bg-red-500 text-white border-red-500'
                  : 'border-gray-300 hover:bg-gray-100'
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="w-9 h-9 rounded border border-gray-300 text-sm hover:bg-gray-100
              disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}