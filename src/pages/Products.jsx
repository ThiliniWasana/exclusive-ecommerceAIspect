import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/productService'

const CATEGORIES = [
  'All', 'Computers', 'Gaming', 'Fashion',
  'Camera', 'Furniture', 'Sports', 'Toys', 'Pets', 'Beauty'
]

const SORT_OPTIONS = [
  { value: 'default',    label: 'Default'            },
  { value: 'price-low',  label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated'          },
]

export default function Products() {
  const [searchParams, setSearchParams]         = useSearchParams()
  const [products,          setProducts]        = useState([])
  const [sortBy,            setSortBy]          = useState('default')
  const [currentPage,       setCurrentPage]     = useState(1)
  const [loading,           setLoading]         = useState(true)
  const productsPerPage = 8

  // Read category from URL — decode it properly
  const selectedCategory = decodeURIComponent(searchParams.get('category') || 'All')

  const handleCategory = (cat) => {
    if (cat === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: cat })
    }
    setCurrentPage(1)
  }

  useEffect(() => {
    setLoading(true)
    getProducts(selectedCategory, sortBy)
      .then(data => {
        setProducts(data)
        setCurrentPage(1)
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [selectedCategory, sortBy])

  const totalPages = Math.ceil(products.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const paginated  = products.slice(startIndex, startIndex + productsPerPage)

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <p className="text-sm text-gray-400 mb-6">
        Home &nbsp;/&nbsp;
        <span className="text-black">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory}
        </span>
      </p>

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

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none"
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-400 mb-6">
        {loading ? 'Loading...' : `${products.length} products found`}
      </p>

      {/* Products grid */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading products...</div>
      ) : paginated.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No products found in "{selectedCategory}"
          <br />
          <button
            onClick={() => handleCategory('All')}
            className="mt-4 bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {paginated.map(p => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              price={p.price}
              oldPrice={p.old_price}
              rating={p.rating}
              reviews={p.reviews}
              badge={p.badge}
              image={p.image}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-9 h-9 rounded border border-gray-300 text-sm hover:bg-gray-100 disabled:opacity-40"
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
            className="w-9 h-9 rounded border border-gray-300 text-sm hover:bg-gray-100 disabled:opacity-40"
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}