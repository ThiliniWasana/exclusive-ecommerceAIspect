import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useNavigate } from 'react-router-dom'
import { getProducts } from '../services/productService'

export default function BestSelling() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts('', 'rating').then(data => {
      // Show top 4 rated products
      setProducts(data.slice(0, 4))
    }).catch(err => console.error(err))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
            <span className="text-red-500 text-sm font-semibold">This Month</span>
          </div>
          <h2 className="text-2xl font-bold">Best Selling Products</h2>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="bg-red-500 text-white px-8 py-2.5 rounded hover:bg-red-600 transition text-sm"
        >
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(p => (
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
    </section>
  )
}