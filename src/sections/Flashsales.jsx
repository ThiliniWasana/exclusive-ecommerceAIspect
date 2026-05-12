import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";


const PRODUCTS = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    badge: "-40%",
    image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=300",
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
    badge: "-35%",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 4,
    reviews: 99,
    badge: "-30%",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300",
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4,
    reviews: 99,
    badge: "-25%",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300",
  },
];
function useCountdown(target) {
  const [time, setTime] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });
  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) return { ...prev, seconds: seconds - 1 };
        if (minutes > 0) return { ...prev, minutes: minutes - 1, seconds: 59 };
        if (hours > 0)
          return { ...prev, hours: hours - 1, minutes: 59, seconds: 59 };
        if (days > 0)
          return { days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return time;
}

function Pad({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xs text-gray-500 mb-1">{label}</span>
      <span className="text-2xl font-bold">
        {String(value).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function FlashSales() {
  const time = useCountdown();
   const navigate = useNavigate()

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-8 bg-red-500 rounded-sm inline-block"></span>
            <span className="text-red-500 text-sm font-semibold">Today's</span>
          </div>
          <div className="flex items-end gap-6">
            <h2 className="text-2xl font-bold">Flash Sales</h2>
            <div className="flex items-center gap-3">
              <Pad value={time.days} label="Days" />
              <span className="text-red-500 font-bold text-xl mb-1">:</span>
              <Pad value={time.hours} label="Hours" />
              <span className="text-red-500 font-bold text-xl mb-1">:</span>
              <Pad value={time.minutes} label="Minutes" />
              <span className="text-red-500 font-bold text-xl mb-1">:</span>
              <Pad value={time.seconds} label="Seconds" />
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            ‹
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            ›
          </button>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>

      {/* View all */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate("/products")}
          className="bg-red-500 text-white px-12 py-3 rounded hover:bg-red-600 transition"
        >
          View All Products
        </button>
      </div>
    </section>
  );
}
