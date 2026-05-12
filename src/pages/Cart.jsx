import { useCart } from '../context/CartContext'
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const shipping = 0
  const total = cartTotal + shipping

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-2xl font-medium text-gray-400 mb-4">Your cart is empty</p>
        <Link
          to="/products"
          className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition text-sm"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-8">
        Home &nbsp;/&nbsp; <span className="text-black">Cart</span>
      </p>

      {/* Cart table */}
      <div className="w-full">

        {/* Header */}
        <div className="hidden md:grid grid-cols-12 bg-white shadow-sm rounded px-4 py-4 mb-4 text-sm font-medium">
          <div className="col-span-5">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-3 text-center">Quantity</div>
          <div className="col-span-2 text-center">Subtotal</div>
        </div>

        {/* Cart items */}
        <div className="flex flex-col gap-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="grid grid-cols-12 items-center bg-white shadow-sm rounded px-4 py-4 gap-2"
            >
              {/* Product */}
              <div className="col-span-12 md:col-span-5 flex items-center gap-4">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <FiTrash2 size={16} />
                </button>
                <img src={item.image} alt={item.name} className="w-14 h-14 object-contain bg-gray-100 rounded" />
                <p className="text-sm font-medium">{item.name}</p>
              </div>

              {/* Price */}
              <div className="col-span-4 md:col-span-2 text-center text-sm">
                <span className="md:hidden text-gray-400 text-xs block">Price</span>
                ${item.price}
              </div>

              {/* Quantity */}
              <div className="col-span-4 md:col-span-3 flex items-center justify-center gap-2">
                <span className="md:hidden text-gray-400 text-xs block w-full text-center mb-1">Qty</span>
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2 py-1 hover:bg-gray-100 transition"
                  >
                    <FiMinus size={12} />
                  </button>
                  <span className="px-3 py-1 text-sm min-w-[32px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 hover:bg-gray-100 transition"
                  >
                    <FiPlus size={12} />
                  </button>
                </div>
              </div>

              {/* Subtotal */}
              <div className="col-span-4 md:col-span-2 text-center text-sm font-medium text-red-500">
                <span className="md:hidden text-gray-400 text-xs block">Subtotal</span>
                ${item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex flex-col md:flex-row justify-between items-start mt-8 gap-6">

        {/* Buttons */}
        <div className="flex gap-4">
          <Link
            to="/products"
            className="border border-gray-300 px-6 py-2.5 rounded text-sm hover:bg-gray-50 transition"
          >
            Return To Shop
          </Link>
          <button
            onClick={clearCart}
            className="border border-gray-300 px-6 py-2.5 rounded text-sm hover:bg-gray-50 transition"
          >
            Clear Cart
          </button>
        </div>

        {/* Coupon */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Coupon Code"
            className="border border-gray-300 rounded px-4 py-2 text-sm outline-none"
          />
          <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600 transition">
            Apply Coupon
          </button>
        </div>
      </div>

      {/* Cart total box */}
      <div className="flex justify-end mt-10">
        <div className="border border-gray-300 rounded p-6 w-full md:w-96">
          <h3 className="text-lg font-semibold mb-4">Cart Total</h3>

          <div className="flex justify-between text-sm py-3 border-b border-gray-200">
            <span>Subtotal</span>
            <span>${cartTotal}</span>
          </div>
          <div className="flex justify-between text-sm py-3 border-b border-gray-200">
            <span>Shipping</span>
            <span className="text-green-500">Free</span>
          </div>
          <div className="flex justify-between text-sm font-semibold py-3">
            <span>Total</span>
            <span>${total}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-red-500 text-white py-3 rounded mt-4 hover:bg-red-600 transition text-sm"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}