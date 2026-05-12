import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";

const PRODUCTS = [
  {
    id: 20,
    name: "The North Coat",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=300",
  },
  {
    id: 21,
    name: "Gucci Duffle Bag",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 355,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300",
  },
  {
    id: 22,
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 4,
    reviews: 60,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300",
  },
  {
    id: 23,
    name: "Small BookShelf",
    price: 360,
    oldPrice: null,
    rating: 5,
    reviews: 65,
    image: "https://images.unsplash.com/photo-1588279102819-c2c6d19c50be?w=300",
  },
];

export default function BestSelling() {
    const navigate = useNavigate() 
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block" />
            <span className="text-red-500 text-sm font-semibold">
              This Month
            </span>
          </div>
          <h2 className="text-2xl font-bold">Best Selling Products</h2>
        </div>
        <button
          onClick={() => navigate("/products")}
          className="bg-red-500 text-white px-8 py-2.5 rounded hover:bg-red-600 transition text-sm"
        >
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}
