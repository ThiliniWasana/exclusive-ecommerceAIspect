import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AiFillStar, AiOutlineStar, AiFillHeart } from 'react-icons/ai'
import { FiMinus, FiPlus, FiHeart, FiTruck, FiRefreshCw } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'
import { getProductById } from '../services/productService'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id }     = useParams()
  const navigate   = useNavigate()
  const { addToCart }                                       = useCart()
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist()

  const [product,       setProduct]       = useState(null)
  const [related,       setRelated]       = useState([])
  const [loading,       setLoading]       = useState(true)
  const [selectedImg,   setSelectedImg]   = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize,  setSelectedSize]  = useState('M')
  const [quantity,      setQuantity]      = useState(1)
  const [buyLoading,    setBuyLoading]    = useState(false)
  const [cartLoading,   setCartLoading]   = useState(false)

  useEffect(() => {
    setLoading(true)
    window.scrollTo(0, 0)
    getProductById(id)
      .then(data => {
        setProduct(data)
        setRelated(data.related || [])
        setQuantity(1)
        setSelectedImg(0)
      })
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center text-gray-400">
        <div className="text-4xl mb-4">⏳</div>
        Loading product...
      </div>
    )
  }

  if (!product) return null

  const wishlisted = isWishlisted(product.id)

  // Parse colors and sizes
  let colors = ['#4A90D9', '#E07575']
  let sizes  = ['XS', 'S', 'M', 'L', 'XL']
  try {
    if (product.colors) colors = JSON.parse(product.colors)
    if (product.sizes)  sizes  = JSON.parse(product.sizes)
  } catch {}

  const images = [product.image, product.image, product.image, product.image]

  // ── Add to cart (stay on page) ──
  const handleAddToCart = async (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setCartLoading(true)
    try {
      await addToCart({
        id:       Number(product.id),
        name:     product.name,
        price:    Number(product.price),
        image:    product.image,
        oldPrice: product.old_price,
        rating:   product.rating,
        reviews:  product.reviews,
        badge:    product.badge,
        quantity,
      })
      toast.success(`${product.name} added to cart! 🛒`)
    } catch (err) {
      toast.error('Failed to add to cart')
    } finally {
      setCartLoading(false)
    }
  }

  // ── Buy Now (add then go to checkout) ──
  const handleBuyNow = async () => {
    setBuyLoading(true)
    try {
      await addToCart({
        id:       Number(product.id),
        name:     product.name,
        price:    Number(product.price),
        image:    product.image,
        oldPrice: product.old_price,
        rating:   product.rating,
        reviews:  product.reviews,
        badge:    product.badge,
        quantity,
      })
      // Wait for cart to update then navigate
      setTimeout(() => {
        navigate('/checkout')
      }, 500)
    } catch (err) {
      toast.error('Failed to process')
      setBuyLoading(false)
    }
  }

  // ── Wishlist toggle ──
  const handleWishlist = async () => {
    try {
      if (wishlisted) {
        await removeFromWishlist(Number(product.id))
        toast('Removed from wishlist', { icon: '💔' })
      } else {
        await addToWishlist({
          id:       Number(product.id),
          name:     product.name,
          price:    Number(product.price),
          image:    product.image,
          oldPrice: product.old_price,
          rating:   product.rating,
          reviews:  product.reviews,
          badge:    product.badge,
        })
        toast.success('Added to wishlist! ❤️')
      }
    } catch (err) {
      toast.error('Please login first')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-8">
        Account &nbsp;/&nbsp;
        <span
          className="cursor-pointer hover:text-red-500"
          onClick={() => navigate(`/products?category=${encodeURIComponent(product.category)}`)}
        >
          {product.category}
        </span>
        &nbsp;/&nbsp;
        <span className="text-black font-medium">{product.name}</span>
      </p>

      {/* Main section */}
      <div className="flex flex-col lg:flex-row gap-10 mb-16">

        {/* LEFT — Images */}
        <div className="flex flex-row gap-4">

          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className={`w-16 h-16 border-2 rounded-md overflow-hidden flex-shrink-0 transition
                  ${selectedImg === i
                    ? 'border-red-500'
                    : 'border-gray-200 hover:border-gray-400'
                  }`}
              >
                <img
                  src={img}
                  alt={`view ${i + 1}`}
                  className="w-full h-full object-contain bg-gray-100 p-1"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="w-72 lg:w-96 h-80 lg:h-96 bg-gray-100 rounded-md flex items-center justify-center">
            <img
              src={images[selectedImg]}
              alt={product.name}
              className="w-full h-full object-contain p-6"
            />
          </div>
        </div>

        {/* RIGHT — Info */}
        <div className="flex-1 max-w-lg">

          {/* Name */}
          <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                i < Math.floor(product.rating)
                  ? <AiFillStar    key={i} className="text-yellow-400" size={16} />
                  : <AiOutlineStar key={i} className="text-gray-300"   size={16} />
              ))}
            </div>
            <span className="text-gray-400 text-sm">({product.reviews} Reviews)</span>
            <span className="text-gray-300">|</span>
            <span className="text-green-500 text-sm font-medium">In Stock</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-semibold">${product.price}</span>
            {product.old_price && (
              <span className="text-gray-400 line-through text-lg">${product.old_price}</span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-7 pb-4 border-b border-gray-200 mb-4">
            {product.description ||
              'High quality product with premium materials. Designed for comfort and durability. Perfect for everyday use.'}
          </p>

          {/* Colors */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-medium w-16">Colours:</span>
            <div className="flex gap-2">
              {colors.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  style={{ backgroundColor: color }}
                  className={`w-6 h-6 rounded-full border-4 transition
                    ${selectedColor === i
                      ? 'border-gray-700 scale-110'
                      : 'border-transparent hover:scale-105'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium w-16">Size:</span>
            <div className="flex gap-2 flex-wrap">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 text-sm border rounded transition
                    ${selectedSize === size
                      ? 'bg-red-500 text-white border-red-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-red-400'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Buy Now + Wishlist */}
          <div className="flex items-center gap-4 mb-8 flex-wrap">

            {/* Quantity */}
            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="px-3 py-2.5 hover:bg-gray-100 transition"
              >
                <FiMinus size={14} />
              </button>
              <span className="px-5 py-2.5 text-sm font-medium border-x border-gray-300 min-w-[50px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-3 py-2.5 bg-red-500 text-white hover:bg-red-600 transition"
              >
                <FiPlus size={14} />
              </button>
            </div>

            {/* Buy Now */}
            <button
              onClick={handleBuyNow}
              disabled={buyLoading}
              className="bg-red-500 text-white px-8 py-2.5 rounded hover:bg-red-600 transition text-sm font-medium disabled:opacity-60 min-w-[100px]"
            >
              {buyLoading ? 'Processing...' : 'Buy Now'}
            </button>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className={`border rounded p-2.5 transition
                ${wishlisted
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-300 hover:border-red-500'
                }`}
            >
              {wishlisted
                ? <AiFillHeart className="text-red-500" size={20} />
                : <FiHeart size={20} />
              }
            </button>
          </div>

          {/* Delivery info */}
          <div className="border border-gray-200 rounded-md overflow-hidden">
            <div className="flex items-center gap-4 px-5 py-4 border-b border-gray-200">
              <FiTruck size={28} className="flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Free Delivery</p>
                <p className="text-xs text-gray-400 underline cursor-pointer mt-0.5">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 px-5 py-4">
              <FiRefreshCw size={28} className="flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Return Delivery</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Free 30 Days Delivery Returns.{' '}
                  <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      {related.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
            <span className="text-red-500 text-sm font-semibold">Related Item</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map(p => (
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
        </div>
      )}
    </div>
  )
}