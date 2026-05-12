import { useWishlist } from "../context/WishlistContext";
import { AiFillStar } from "react-icons/ai";
import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const JUST_FOR_YOU = [
  {
    id: 100,
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    oldPrice: 1160,
    rating: 5,
    reviews: 65,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300",
  },
  {
    id: 101,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 4,
    reviews: 44,
    badge: "-35%",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300",
  },
  {
    id: 102,
    name: "HAVIT HV-G92 Gamepad",
    price: 560,
    oldPrice: null,
    rating: 5,
    reviews: 75,
    badge: "-40%",
    image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=300",
  },
  {
    id: 103,
    name: "AK-900 Wired Keyboard",
    price: 200,
    oldPrice: 830,
    rating: 4,
    reviews: 44,
    badge: "-40%",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
  },
];

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToWishlist, isWishlisted } =
    useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-medium">Wishlist ({wishlist.length})</h2>
        <button
          className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-50 transition"
          onClick={() => alert("Move All To Bag coming soon!")}
        >
          Move All To Bag
        </button>
      </div>

      {/* Wishlist items */}
      {wishlist.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-4">Your wishlist is empty</p>
          <Link
            to="/"
            className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition text-sm"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {wishlist.map((product) => (
            <WishlistCard
              key={product.id}
              product={product}
              onRemove={() => removeFromWishlist(product.id)}
            />
          ))}
        </div>
      )}

      {/* Just For You */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
            <span className="text-red-500 text-sm font-semibold">
              Just For You
            </span>
          </div>
        </div>
        <button className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-50 transition">
          See All
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {JUST_FOR_YOU.map((product) => (
          <WishlistCard
            key={product.id}
            product={product}
            onRemove={() => removeFromWishlist(product.id)}
            showAdd={!isWishlisted(product.id)}
            onAdd={() => addToWishlist(product)}
          />
        ))}
      </div>
    </div>
  );
}

function WishlistCard({ product, onRemove, showAdd, onAdd }) {
  const { isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group relative w-full">
      <div className="relative bg-gray-100 rounded-md overflow-hidden h-52 flex items-center justify-center">
        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded
            ${product.badge === "NEW" ? "bg-green-500" : "bg-red-500"}`}
          >
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="h-36 object-contain"
        />

        {/* Delete / Add icon */}
        <button
          onClick={wishlisted ? onRemove : onAdd}
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:scale-110 transition"
        >
          <FiTrash2 className={wishlisted ? "text-red-500" : "text-gray-400"} />
        </button>

        {/* Add to Cart */}
        <button
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2
          opacity-0 group-hover:opacity-100 transition"
        >
          Add To Cart
        </button>
      </div>

      {/* Info */}
      <div className="mt-3">
        <p className="text-sm font-medium truncate">{product.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-500 font-semibold text-sm">
            ${product.price}
          </span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${product.oldPrice}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <AiFillStar
              key={i}
              className={
                i < product.rating ? "text-yellow-400" : "text-gray-300"
              }
              size={13}
            />
          ))}
          <span className="text-gray-400 text-xs ml-1">
            ({product.reviews})
          </span>
        </div>
      </div>
    </div>
  );
}
