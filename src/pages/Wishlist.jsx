import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { AiFillStar } from 'react-icons/ai'
import { FiTrash2 } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Wishlist() {
  const { wishlist, removeFromWishlist, loading } = useWishlist()
  const { addToCart } = useCart()
  const { user }      = useAuth()
  const navigate      = useNavigate()

  // Not logged in
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-xl text-gray-400 mb-4">Please login to view your wishlist</p>
        <Link
          to="/login"
          className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition text-sm"
        >
          Login
        </Link>
      </div>
    )
  }

  // Loading
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-gray-400 text-lg">Loading wishlist...</p>
      </div>
    )
  }

  const handleMoveAllToBag = async () => {
    for (const item of wishlist) {
      await addToCart({ id: item.product_id, ...item })
    }
    toast.success('All items moved to cart!')
    navigate('/cart')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-medium">
          Wishlist ({wishlist.length})
        </h2>
        {wishlist.length > 0 && (
          <button
            onClick={handleMoveAllToBag}
            className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-50 transition"
          >
            Move All To Bag
          </button>
        )}
      </div>

      {/* Empty state */}
      {wishlist.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-4">Your wishlist is empty</p>
          <Link
            to="/products"
            className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition text-sm"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {wishlist.map(item => (
            <WishlistCard
              key={item.id}
              item={item}
              onRemove={() => removeFromWishlist(item.product_id)}
              onAddToCart={() => {
                addToCart({ id: item.product_id, ...item })
                toast.success(`${item.name} added to cart! 🛒`)
              }}
            />
          ))}
        </div>
      )}

      {/* Just For You section */}
      <div className="flex items-center justify-between mb-6 mt-4">
        <div className="flex items-center gap-2">
          <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
          <span className="text-red-500 text-sm font-semibold">Just For You</span>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-50 transition"
        >
          See All
        </button>
      </div>
    </div>
  )
}

function WishlistCard({ item, onRemove, onAddToCart }) {
  return (
    <div className="group relative w-full">
      <div className="relative bg-gray-100 rounded-md overflow-hidden h-52 flex items-center justify-center">

        {/* Badge */}
        {item.badge && (
          <span className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded
            ${item.badge === 'NEW' ? 'bg-green-500' : 'bg-red-500'}`}>
            {item.badge}
          </span>
        )}

        <img
          src={item.image}
          alt={item.name}
          className="h-36 object-contain"
        />

        {/* Delete button */}
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:scale-110 transition z-10"
        >
          <FiTrash2 className="text-red-500" size={15} />
        </button>

        {/* Add to cart on hover */}
        <button
          onClick={onAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2
            opacity-0 group-hover:opacity-100 transition z-10 hover:bg-red-500"
        >
          Add To Cart
        </button>
      </div>

      {/* Info */}
      <div className="mt-3">
        <p className="text-sm font-medium truncate">{item.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-500 font-semibold text-sm">${item.price}</span>
          {item.oldPrice && (
            <span className="text-gray-400 line-through text-sm">${item.oldPrice}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <AiFillStar
              key={i}
              className={i < item.rating ? 'text-yellow-400' : 'text-gray-300'}
              size={13}
            />
          ))}
          <span className="text-gray-400 text-xs ml-1">({item.reviews})</span>
        </div>
      </div>
    </div>
  )
}