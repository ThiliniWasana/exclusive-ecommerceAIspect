import { FiHeart, FiEye } from 'react-icons/fi'
import { AiFillStar, AiFillHeart } from 'react-icons/ai'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function ProductCard({ id, image, name, price, oldPrice, rating = 4, reviews = 0, badge }) {
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const wishlisted = isWishlisted(id)

  const toggleWishlist = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (wishlisted) {
      await removeFromWishlist(id)
      toast('Removed from wishlist', { icon: '💔' })
    } else {
      await addToWishlist({ id, image, name, price, oldPrice, rating, reviews, badge })
      toast.success('Added to wishlist!')
    }
  }

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    await addToCart({ id, image, name, price, oldPrice, rating, reviews, badge })
    toast.success(`${name} added to cart! 🛒`)
  }

  const handleCardClick = () => {
    navigate(`/product/${id}`)
  }

  return (
    <div className="group relative w-full cursor-pointer" onClick={handleCardClick}>

      {/* Image box */}
      <div className="relative bg-gray-100 rounded-md overflow-hidden h-52 flex items-center justify-center">

        {/* Badge */}
        {badge && (
          <span className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded z-10
            ${badge === 'NEW' ? 'bg-green-500' : 'bg-red-500'}`}>
            {badge}
          </span>
        )}

        {/* Product image */}
        <img
          src={image}
          alt={name}
          className="h-36 object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Heart / Wishlist button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow transition hover:scale-110 z-10"
        >
          {wishlisted
            ? <AiFillHeart className="text-red-500" size={16} />
            : <FiHeart size={16} />
          }
        </button>

        {/* Quick view button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            navigate(`/product/${id}`)
          }}
          className="absolute top-10 right-2 bg-white rounded-full p-1.5 shadow
            opacity-0 group-hover:opacity-100 transition hover:text-red-500 z-10"
        >
          <FiEye size={16} />
        </button>

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2
            opacity-0 group-hover:opacity-100 transition z-10 hover:bg-red-500"
        >
          Add To Cart
        </button>
      </div>

      {/* Product info */}
      <div className="mt-3">
        <p className="text-sm font-medium truncate">{name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-500 font-semibold text-sm">${price}</span>
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">${oldPrice}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <AiFillStar
              key={i}
              className={i < rating ? 'text-yellow-400' : 'text-gray-300'}
              size={13}
            />
          ))}
          <span className="text-gray-400 text-xs ml-1">({reviews})</span>
        </div>
      </div>
    </div>
  )
}